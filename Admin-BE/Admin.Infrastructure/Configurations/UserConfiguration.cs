using Admin.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection.Emit;
using System.Text;
using System.Threading.Tasks;

namespace Admin.Infrastructure.Configurations
{
    public class UserConfiguration : IEntityTypeConfiguration<Admin.Domain.Entities.User>
    {
        public void Configure(EntityTypeBuilder<User> builder)
        {
            builder.HasKey(x => x.Id);

            builder.Property(x => x.FirstName)
                   .HasMaxLength(200)
                   .IsRequired();
            builder.Property(x => x.LastName)
                   .HasMaxLength(200)
                   .IsRequired();

            //builder.HasMany(s => s.Group)
            //        .WithMany(c => c.Users)
            //        .UsingEntity<Dictionary<string, object>>(
            //            "UserLocations",
            //            j => j
            //                .HasOne<Location>()
            //                .WithMany()
            //                .HasForeignKey("LocationsId")
            //                .OnDelete(DeleteBehavior.Cascade),
            //            j => j
            //                .HasOne<User>()
            //                .WithMany()
            //                .HasForeignKey("UsersId")
            //                .OnDelete(DeleteBehavior.Cascade)
            //            }
    }
}
