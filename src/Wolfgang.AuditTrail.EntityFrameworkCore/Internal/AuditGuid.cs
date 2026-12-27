using System;
#if !NET9_0_OR_GREATER
using System.Security.Cryptography;
#endif

namespace Wolfgang.AuditTrail.Internal;

/// <summary>
/// The default <c>HeaderId</c> / <c>TransactionId</c> generator: time-ordered GUID v7
/// (RFC 9562), so new audit rows append at the end of the primary-key and
/// (TransactionId, Ordinal) indexes instead of landing at random points in them (#569).
/// </summary>
/// <remarks>
/// The first 48 bits are the Unix time in milliseconds, so the values sort by creation time
/// in their string form and as big-endian bytes. Values made in the same millisecond are in
/// random order among themselves. SQL Server compares a <c>uniqueidentifier</c> by its last six
/// bytes first, which are random here, so its indexes get no benefit from the time order.
/// </remarks>
internal static class AuditGuid
{
    /// <summary>A generator that stamps each value with <paramref name="timeProvider"/>'s current time.</summary>
    public static Func<Guid> Version7(TimeProvider timeProvider)
    {
        return () => CreateVersion7(timeProvider.GetUtcNow());
    }



    /// <summary>A GUID v7 for <paramref name="timestamp"/>.</summary>
    /// <exception cref="ArgumentOutOfRangeException"><paramref name="timestamp"/> is before the Unix epoch.</exception>
    public static Guid CreateVersion7(DateTimeOffset timestamp)
    {
#if NET9_0_OR_GREATER
        return Guid.CreateVersion7(timestamp);
#else
        var milliseconds = timestamp.ToUnixTimeMilliseconds();
        if (milliseconds < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(timestamp), timestamp, "A GUID v7 timestamp cannot be before the Unix epoch.");
        }

        Span<byte> random = stackalloc byte[10];
        RandomNumberGenerator.Fill(random);

        // Guid(int, short, short, ...) lays a, b and c out so that the string form reads
        // them most-significant first: a and b carry the 48-bit timestamp, c the version
        // nibble 7 over 12 random bits, and d the RFC 9562 variant bits 10 over 6 random bits.
        return new Guid
        (
            unchecked((int)(milliseconds >> 16)),
            unchecked((short)milliseconds),
            unchecked((short)(0x7000 | ((random[0] & 0x0F) << 8) | random[1])),
            (byte)(0x80 | (random[2] & 0x3F)),
            random[3],
            random[4],
            random[5],
            random[6],
            random[7],
            random[8],
            random[9]
        );
#endif
    }
}
