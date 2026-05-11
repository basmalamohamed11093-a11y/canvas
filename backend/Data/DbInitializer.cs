using CanvasBid.Models;
using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;

namespace CanvasBid.Data;

public static class DbInitializer
{
    public static async Task InitializeAsync(CanvasBidDbContext context)
    {
        // Automatically apply any pending migrations
        await context.Database.MigrateAsync();

        // Check if there are any users already
        if (await context.Users.AnyAsync())
        {
            return;   // DB has been seeded
        }

        // Seed initial admin user
        var (passwordHash, passwordSalt) = HashPassword("AdminPassword123!");
        var adminUser = new User
        {
            UserName = "admin",
            Email = "admin@canvasbid.com",
            Password = passwordHash,
            PasswordSalt = passwordSalt,
            Role = UserRole.Admin,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };

        await context.Users.AddAsync(adminUser);
        await context.SaveChangesAsync();
    }

    private static (string hash, string salt) HashPassword(string password)
    {
        var salt = RandomNumberGenerator.GetBytes(16);
        var hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, 10000, HashAlgorithmName.SHA256, 20);

        var hashBase64 = Convert.ToBase64String(hash);
        var saltBase64 = Convert.ToBase64String(salt);
        return (hashBase64, saltBase64);
    }
}
