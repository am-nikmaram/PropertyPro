using PropertyPro.Api.Authorization;
using PropertyPro.Api.Extensions;
using PropertyPro.Api.Middleware;
using PropertyPro.Api.Services;
using PropertyPro.Application;
using PropertyPro.Application.Common.Interfaces;
using PropertyPro.Infrastructure;
using PropertyPro.Infrastructure.Identity;
using PropertyPro.Infrastructure.Persistence;
using PropertyPro.Infrastructure.Persistence.Interceptors;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddPropertyProSwagger();

builder.Services.AddApplication();


builder.Services.AddInfrastructure(
    builder.Configuration);
builder.Services.AddPropertyProAuthorization();

builder.Services.AddExceptionHandler<
    GlobalExceptionHandler>();

builder.Services.AddProblemDetails();

builder.Services.AddHttpContextAccessor();

builder.Services.AddScoped<ICurrentUserService,
    CurrentUserService>();

builder.Services.AddScoped<
    AuditableEntityInterceptor>();


// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
// builder.Services.AddOpenApi();

var app = builder.Build();

app.UsePropertyProSwagger();

using (var scope = app.Services.CreateScope())
{
    await IdentitySeeder.SeedRolesAsync(
        scope.ServiceProvider);

    if (app.Environment.IsDevelopment())
    {
        await IdentitySeeder.SeedDevelopmentAdminAsync(
            scope.ServiceProvider,
            builder.Configuration);
    }
}

app.UseExceptionHandler();

using (var scope = app.Services.CreateScope())
{
    var initializer = scope.ServiceProvider
        .GetRequiredService<DatabaseInitializer>();

    await initializer.InitializeAsync();

    if (app.Environment.IsDevelopment())
    {
        await IdentitySeeder.AssignDevelopmentAdminOrganizationAsync(
            scope.ServiceProvider,
            builder.Configuration);
    }
}



app.UseHttpsRedirection();

app.UseDefaultFiles();
app.UseStaticFiles();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();


app.MapFallbackToFile("index.html");

app.Run();
