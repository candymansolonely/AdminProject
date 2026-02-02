using Admin.Domain;
using Admin.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace Admin.Infrastructure.Persistence
{
    public class AppDbContext : DbContext
    {
        public DbSet<Admin.Domain.Entities.User> Users { get; set; }
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {

        }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // TODO: có thể phải thêm dòng này cho các cấu hình chung của các class kế thừa BaseModel
            base.OnModelCreating(modelBuilder);

            SetConfigToEntitys(modelBuilder);

            modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
        }
        private void SetConfigToEntitys(ModelBuilder modelBuilder)
        {
            foreach (var entityType in modelBuilder.Model.GetEntityTypes()) // lấy tất cả các entities được định nghĩa hoặc liên quan trong DbSet
            {
                foreach (var property in entityType.GetProperties().Where(p => p.ClrType == typeof(DateTime) || p.ClrType == typeof(DateTime?)))
                {
                    property.SetValueConverter(new ValueConverter<DateTime, DateTime>(
                        v => v.Kind == DateTimeKind.Utc ? v : v.ToUniversalTime(), // khi lưu DB
                        v => DateTime.SpecifyKind(v, DateTimeKind.Utc)             // khi đọc DB
                    ));
                }
                // set ID làm primary key cho tất cả các entity kế thừa BaseModel
                if (typeof(BaseModel).IsAssignableFrom(entityType.ClrType))
                {
                    modelBuilder.Entity(entityType.ClrType).HasKey("Id");
                }


            }
            // Áp dụng tất cả các cấu hình từ assembly hiện tại
            modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
        }
    }
}
public class AppDbContextFactory : IDesignTimeDbContextFactory<AppDbContext>
{
    public AppDbContext CreateDbContext(string[] args)
    {
        var optionsBuilder = new DbContextOptionsBuilder<AppDbContext>();
        optionsBuilder.UseSqlServer("Data Source=.;Initial Catalog=AuthenAuthorization;Integrated Security=True;TrustServerCertificate=True");
        return new AppDbContext(optionsBuilder.Options);
    }
}