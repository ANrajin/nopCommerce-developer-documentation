# Plugin Architecture

Understanding the nopCommerce plugin architecture is essential for building well-integrated extensions.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Nop.Web (Presentation)                   │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                   Nop.Web.Framework                     ││
│  │  ┌───────────────┐  ┌───────────────┐  ┌─────────────┐ ││
│  │  │   Your Plugin │  │ Other Plugins │  │  Widgets    │ ││
│  │  └───────────────┘  └───────────────┘  └─────────────┘ ││
│  └─────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│                     Nop.Services (Business Logic)           │
├─────────────────────────────────────────────────────────────┤
│                     Nop.Data (Data Access)                  │
├─────────────────────────────────────────────────────────────┤
│                     Nop.Core (Domain Models)                │
└─────────────────────────────────────────────────────────────┘
```

## Core Libraries

### Nop.Core
The foundation layer containing:
- **Domain entities** (Product, Customer, Order, etc.)
- **Interfaces** for core functionality
- **Configuration classes**
- **Caching abstractions**
- **Common utilities**

### Nop.Data
Data access layer providing:
- **Entity Framework Core** DbContext
- **Repository pattern** implementation
- **Database migrations**
- **Data providers** (SQL Server, MySQL, PostgreSQL)

### Nop.Services
Business logic layer with:
- **Service interfaces and implementations**
- **Event publishing/handling**
- **Caching strategies**
- **Logging and auditing**

### Nop.Web.Framework
Web-specific functionality:
- **Base controllers**
- **Action filters**
- **Tag helpers**
- **MVC infrastructure**

## Plugin Discovery

nopCommerce discovers plugins at application startup:

```csharp
// 1. Scans /Plugins directory for plugin.json files
// 2. Loads plugin assemblies dynamically
// 3. Registers plugin services via DI
// 4. Initializes plugin databases (if any)
```

### plugin.json Structure

```json
{
  "Group": "Payment methods",
  "FriendlyName": "My Payment Plugin",
  "SystemName": "MyCompany.MyPaymentPlugin",
  "Version": "1.0.0",
  "SupportedVersions": ["4.70"],
  "Author": "Your Company",
  "DisplayOrder": 1,
  "FileName": "MyCompany.MyPaymentPlugin.dll",
  "Description": "A custom payment plugin"
}
```

## Dependency Injection

Plugins register services using the `INopStartup` interface:

```csharp
public class PluginStartup : INopStartup
{
    public void ConfigureServices(IServiceCollection services, IConfiguration configuration)
    {
        // Register your services
        services.AddScoped<IMyService, MyService>();
    }

    public void Configure(IApplicationBuilder application)
    {
        // Configure middleware if needed
    }

    // Lower numbers execute first
    public int Order => 3000;
}
```

::: info Service Lifetimes
- `AddScoped` - Created once per request (most common)
- `AddTransient` - Created each time requested
- `AddSingleton` - Single instance for application lifetime
:::

## Plugin Base Classes

### BasePlugin

The foundation for all plugins:

```csharp
public class MyPlugin : BasePlugin
{
    public override string GetConfigurationPageUrl()
    {
        return "/Admin/MyPlugin/Configure";
    }
    
    public override async Task InstallAsync()
    {
        // Add settings, locale resources, etc.
        await base.InstallAsync();
    }
    
    public override async Task UninstallAsync()
    {
        // Remove settings, locale resources, etc.
        await base.UninstallAsync();
    }
}
```

### Specialized Base Classes

| Base Class | Purpose |
|------------|---------|
| `BasePlugin` | Standard plugins |
| `BasePaymentMethod` | Payment processing |
| `BaseShippingRateComputationMethod` | Shipping calculation |
| `BaseTaxProvider` | Tax calculation |
| `BaseWidgetPlugin` | Widget rendering |
| `BaseExternalAuthenticationMethod` | OAuth/External auth |

## Event System

nopCommerce uses a publish-subscribe event model:

```csharp
// Subscribe to events
public class MyEventConsumer : IConsumer<OrderPlacedEvent>
{
    public async Task HandleEventAsync(OrderPlacedEvent eventMessage)
    {
        var order = eventMessage.Order;
        // Process the order event
    }
}

// Events are published automatically for CRUD operations
// Or manually via IEventPublisher
```

## Widget Zones

Plugins can render content in predefined zones:

```csharp
public class MyWidgetPlugin : BasePlugin, IWidgetPlugin
{
    public Task<IList<string>> GetWidgetZonesAsync()
    {
        return Task.FromResult<IList<string>>(new List<string>
        {
            PublicWidgetZones.HomepageTop,
            PublicWidgetZones.ProductDetailsTop
        });
    }

    public Type GetWidgetViewComponent(string widgetZone)
    {
        return typeof(MyWidgetViewComponent);
    }
}
```

## Next Steps

- [Creating a Plugin](/plugin-development/creating-plugin) - Build your first plugin
- [Plugin Structure](/plugin-development/plugin-structure) - Understand file organization
- [Services & DI](/plugin-development/services) - Master dependency injection
