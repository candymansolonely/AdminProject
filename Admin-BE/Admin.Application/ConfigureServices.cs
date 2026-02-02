using Microsoft.Extensions.DependencyInjection;
using System.Reflection;

namespace Admin.Application
{
    public static class ConfigureServices
    {
        public static IServiceCollection AddApplicationServices(this IServiceCollection services)
        {
            Assembly assembly = Assembly.GetExecutingAssembly();
            // Đăng ký automap với Assembly hiện tại (Application)
            services.AddAutoMapper(assembly);
            return services;
        }
    }
}
