# Plugin Structure

This guide explains the standard file and folder organization for nopCommerce plugins.

## Standard Directory Layout

```
Nop.Plugin.{Type}.{Name}/
│
├── 📄 Nop.Plugin.{Type}.{Name}.csproj   # Project file
├── 📄 plugin.json                        # Plugin manifest (required)
├── 📄 logo.png                           # Plugin icon (80x80 recommended)
│
├── 📄 {PluginName}Plugin.cs             # Main plugin class
├── 📄 {PluginName}Defaults.cs           # Constants and defaults
├── 📄 {PluginName}Settings.cs           # Plugin settings class
│
├── 📁 Components/                        # View components
│   └── MyWidgetViewComponent.cs
│
├── 📁 Controllers/                       # MVC controllers
│   ├── {PluginName}Controller.cs        # Admin controller
│   └── {PluginName}PublicController.cs  # Public controller
│
├── 📁 Models/                            # View models
│   ├── ConfigurationModel.cs
│   └── PublicInfoModel.cs
│
├── 📁 Services/                          # Business logic
│   ├── I{ServiceName}.cs                # Service interface
│   └── {ServiceName}.cs                 # Service implementation
│
├── 📁 Domain/                            # Entity classes
│   └── MyEntity.cs
│
├── 📁 Data/                             # Data access
│   ├── Mapping/
│   │   └── MyEntityBuilder.cs           # Entity mapping
│   └── SchemaMigration.cs               # Database schema
│
├── 📁 Views/                            # Razor views
│   ├── Configure.cshtml                 # Admin config page
│   └── PublicInfo.cshtml                # Public view
│
├── 📁 Infrastructure/                    # Startup and DI
│   ├── PluginStartup.cs                 # Service registration
│   ├── RouteProvider.cs                 # Custom routes
│   └── EventConsumer.cs                 # Event handlers
│
└── 📁 Validators/                        # Model validation
    └── ConfigurationModelValidator.cs
```

## Essential Files

### plugin.json

The plugin manifest is **required**. It defines metadata nopCommerce uses to discover and manage your plugin.

```json
{
  "Group": "Widgets",
  "FriendlyName": "My Awesome Plugin",
  "SystemName": "Widgets.MyAwesome",
  "Version": "1.0.0",
  "SupportedVersions": ["4.70"],
  "Author": "Your Company",
  "DisplayOrder": 1,
  "FileName": "Nop.Plugin.Widgets.MyAwesome.dll",
  "Description": "Adds awesome widget functionality",
  "DependsOn": ["Widgets.AnotherPlugin"]
}
```

| Property | Required | Description |
|----------|----------|-------------|
| `Group` | Yes | Category in admin panel |
| `FriendlyName` | Yes | Display name |
| `SystemName` | Yes | Unique identifier |
| `Version` | Yes | Plugin version |
| `SupportedVersions` | Yes | Compatible nopCommerce versions |
| `Author` | Yes | Developer/company name |
| `FileName` | Yes | Main assembly name |
| `DisplayOrder` | No | Sort order in lists |
| `Description` | No | Plugin description |
| `DependsOn` | No | Plugin dependencies |

### Main Plugin Class

```csharp
// MyAwesomePlugin.cs
public class MyAwesomePlugin : BasePlugin, IWidgetPlugin
{
    // Required for widgets: define render zones
    public Task<IList<string>> GetWidgetZonesAsync() { }
    
    // Required for widgets: return view component type
    public Type GetWidgetViewComponent(string widgetZone) { }
    
    // Optional: configuration page URL
    public override string GetConfigurationPageUrl() { }
    
    // Optional: custom install logic
    public override async Task InstallAsync() { }
    
    // Optional: custom uninstall logic
    public override async Task UninstallAsync() { }
}
```

### Settings Class

```csharp
// MyAwesomeSettings.cs
using Nop.Core.Configuration;

public class MyAwesomeSettings : ISettings
{
    public bool Enabled { get; set; }
    public string ApiKey { get; set; }
    public int MaxItems { get; set; } = 10;
}
```

## Naming Conventions

### Project & Namespace

| Convention | Example |
|------------|---------|
| Project Name | `Nop.Plugin.{Type}.{Name}` |
| Namespace | Same as project name |
| Assembly | Same as project name |

### Common Types

| Type | Pattern | Example |
|------|---------|---------|
| Widget | `Nop.Plugin.Widgets.{Name}` | `Nop.Plugin.Widgets.Slider` |
| Payment | `Nop.Plugin.Payments.{Name}` | `Nop.Plugin.Payments.Stripe` |
| Shipping | `Nop.Plugin.Shipping.{Name}` | `Nop.Plugin.Shipping.UPS` |
| Tax | `Nop.Plugin.Tax.{Name}` | `Nop.Plugin.Tax.Avalara` |
| Misc | `Nop.Plugin.Misc.{Name}` | `Nop.Plugin.Misc.Export` |
| ExternalAuth | `Nop.Plugin.ExternalAuth.{Name}` | `Nop.Plugin.ExternalAuth.Google` |

### Files and Classes

```csharp
// ✅ Good naming
MyAwesomePlugin.cs          // Main plugin class
MyAwesomeSettings.cs        // Settings
MyAwesomeDefaults.cs        // Constants
MyAwesomeController.cs      // Admin controller
ConfigurationModel.cs       // Admin config model
Configure.cshtml            // Admin config view

// ❌ Avoid
Plugin.cs                   // Too generic
Settings.cs                 // Not specific enough
Controller.cs               // Conflicts with base
```

## View Organization

### Admin Views

Place in `Views/` folder, reference with full path:

```csharp
// In controller
return View("~/Plugins/Widgets.MyAwesome/Views/Configure.cshtml", model);
```

### Component Views

```csharp
// In ViewComponent
return View("~/Plugins/Widgets.MyAwesome/Views/Components/MyWidget.cshtml");
```

### Shared Layouts

Use standard nopCommerce admin layouts:

```html
@{
    Layout = "_ConfigurePlugin";  // For configuration pages
}
```

## Output Directory

After build, your plugin files are copied to:

```
src/Presentation/Nop.Web/Plugins/{SystemName}/
├── Nop.Plugin.Widgets.MyAwesome.dll
├── Nop.Plugin.Widgets.MyAwesome.pdb
├── plugin.json
├── logo.png
└── Views/
    └── ...
```

::: tip Build Target
Add a post-build target in your `.csproj` to automatically copy files to the `Nop.Web/Plugins` folder. See [Creating a Plugin](/plugin-development/creating-plugin#step-2-configure-the-project-file).
:::

## Next Steps

- [Services & DI](/plugin-development/services) - Add business logic
- [Database](/plugin-development/database) - Create custom tables
- [Admin UI](/plugin-development/admin-ui) - Build configuration interfaces
