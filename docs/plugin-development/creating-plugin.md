# Creating Your First Plugin

This step-by-step guide walks you through creating a complete nopCommerce plugin from scratch.

## What We'll Build

A simple "Hello World" plugin that:
- Displays a configuration page in the admin area
- Shows a widget message on the public store
- Demonstrates core plugin concepts

## Step 1: Create the Project

### Using Visual Studio

1. Right-click the `Plugins` folder in Solution Explorer
2. Select **Add > New Project**
3. Choose **Class Library (.NET 8)**
4. Name it: `Nop.Plugin.Widgets.HelloWorld`

### Project Location

```
src/Plugins/
└── Nop.Plugin.Widgets.HelloWorld/
    ├── Nop.Plugin.Widgets.HelloWorld.csproj
    └── ...
```

## Step 2: Configure the Project File

```xml
<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <Copyright>Copyright © Your Company</Copyright>
    <Company>Your Company</Company>
    <Authors>Your Name</Authors>
    <Description>A Hello World widget plugin for nopCommerce</Description>
  </PropertyGroup>

  <ItemGroup>
    <ProjectReference Include="..\..\Presentation\Nop.Web.Framework\Nop.Web.Framework.csproj" />
    <ProjectReference Include="..\..\Libraries\Nop.Services\Nop.Services.csproj" />
    <ProjectReference Include="..\..\Libraries\Nop.Core\Nop.Core.csproj" />
  </ItemGroup>

  <!-- Copy to Nop.Web plugins folder on build -->
  <Target Name="CopyPlugin" AfterTargets="Build">
    <ItemGroup>
      <PluginFiles Include="$(OutputPath)\**\*.*" />
    </ItemGroup>
    <Copy SourceFiles="@(PluginFiles)" 
          DestinationFolder="..\..\Presentation\Nop.Web\Plugins\Widgets.HelloWorld\%(RecursiveDir)" />
  </Target>

</Project>
```

## Step 3: Create plugin.json

```json
{
  "Group": "Widgets",
  "FriendlyName": "Hello World Widget",
  "SystemName": "Widgets.HelloWorld",
  "Version": "1.0.0",
  "SupportedVersions": ["4.70"],
  "Author": "Your Company",
  "DisplayOrder": 100,
  "FileName": "Nop.Plugin.Widgets.HelloWorld.dll",
  "Description": "A sample Hello World widget plugin demonstrating nopCommerce plugin development."
}
```

::: warning System Name Convention
The `SystemName` should follow the pattern: `{Type}.{Name}` (e.g., `Widgets.HelloWorld`, `Payment.Stripe`)
:::

## Step 4: Create the Plugin Class

```csharp
// HelloWorldPlugin.cs
using Nop.Core;
using Nop.Services.Cms;
using Nop.Services.Plugins;
using Nop.Web.Framework.Infrastructure;

namespace Nop.Plugin.Widgets.HelloWorld;

public class HelloWorldPlugin : BasePlugin, IWidgetPlugin
{
    private readonly IWebHelper _webHelper;

    public HelloWorldPlugin(IWebHelper webHelper)
    {
        _webHelper = webHelper;
    }

    /// <summary>
    /// Gets widget zones where this plugin renders content
    /// </summary>
    public Task<IList<string>> GetWidgetZonesAsync()
    {
        return Task.FromResult<IList<string>>(new List<string>
        {
            PublicWidgetZones.HomepageTop
        });
    }

    /// <summary>
    /// Gets the view component for rendering the widget
    /// </summary>
    public Type GetWidgetViewComponent(string widgetZone)
    {
        return typeof(Components.HelloWorldViewComponent);
    }

    /// <summary>
    /// Gets the configuration page URL
    /// </summary>
    public override string GetConfigurationPageUrl()
    {
        return $"{_webHelper.GetStoreLocation()}Admin/HelloWorld/Configure";
    }

    /// <summary>
    /// Install plugin
    /// </summary>
    public override async Task InstallAsync()
    {
        // Add default settings, locale resources, etc.
        await base.InstallAsync();
    }

    /// <summary>
    /// Uninstall plugin
    /// </summary>
    public override async Task UninstallAsync()
    {
        // Remove settings, locale resources, etc.
        await base.UninstallAsync();
    }

    public bool HideInWidgetList => false;
}
```

## Step 5: Create the View Component

```csharp
// Components/HelloWorldViewComponent.cs
using Microsoft.AspNetCore.Mvc;
using Nop.Web.Framework.Components;

namespace Nop.Plugin.Widgets.HelloWorld.Components;

public class HelloWorldViewComponent : NopViewComponent
{
    public IViewComponentResult Invoke(string widgetZone, object additionalData)
    {
        return View("~/Plugins/Widgets.HelloWorld/Views/HelloWorld.cshtml");
    }
}
```

## Step 6: Create the View

```html
<!-- Views/HelloWorld.cshtml -->
@{
    Layout = null;
}

<div class="hello-world-widget" style="
    background: linear-gradient(135deg, #3a8bbb 0%, #28a745 100%);
    color: white;
    padding: 20px;
    text-align: center;
    margin-bottom: 20px;
    border-radius: 8px;">
    <h2 style="margin: 0;">👋 Hello from nopCommerce Plugin!</h2>
    <p style="margin: 10px 0 0 0;">This widget is powered by your custom plugin.</p>
</div>
```

## Step 7: Create Admin Controller

```csharp
// Controllers/HelloWorldController.cs
using Microsoft.AspNetCore.Mvc;
using Nop.Web.Framework;
using Nop.Web.Framework.Controllers;
using Nop.Web.Framework.Mvc.Filters;

namespace Nop.Plugin.Widgets.HelloWorld.Controllers;

[AuthorizeAdmin]
[Area(AreaNames.ADMIN)]
[AutoValidateAntiforgeryToken]
public class HelloWorldController : BasePluginController
{
    [HttpGet]
    public IActionResult Configure()
    {
        return View("~/Plugins/Widgets.HelloWorld/Views/Configure.cshtml");
    }

    [HttpPost]
    public IActionResult Configure(object model)
    {
        // Save settings here
        return Configure();
    }
}
```

## Step 8: Create Admin Configuration View

```html
<!-- Views/Configure.cshtml -->
@{
    Layout = "_ConfigurePlugin";
    ViewData["Title"] = "Configure Hello World Widget";
}

<div class="card card-default">
    <div class="card-header">
        <h5 class="card-title">Hello World Widget Configuration</h5>
    </div>
    <div class="card-body">
        <p>Your Hello World plugin is installed and working!</p>
        <p>The widget will display on the homepage above the content.</p>
        
        <div class="alert alert-info">
            <i class="fas fa-info-circle"></i>
            To see the widget, visit your store's homepage.
        </div>
    </div>
</div>
```

## Step 9: Build and Test

```bash
# Build the plugin
dotnet build src/Plugins/Nop.Plugin.Widgets.HelloWorld

# Run nopCommerce
dotnet run --project src/Presentation/Nop.Web
```

### Install the Plugin

1. Go to **Admin > Configuration > Local plugins**
2. Find "Hello World Widget" in the list
3. Click **Install**
4. Restart the application when prompted

### Verify It Works

1. Visit your store's homepage
2. You should see the "Hello from nopCommerce Plugin!" banner
3. Go to **Admin > Configuration > Widgets**
4. Click **Configure** next to Hello World Widget

## Complete File Structure

```
Nop.Plugin.Widgets.HelloWorld/
├── Nop.Plugin.Widgets.HelloWorld.csproj
├── plugin.json
├── HelloWorldPlugin.cs
├── Components/
│   └── HelloWorldViewComponent.cs
├── Controllers/
│   └── HelloWorldController.cs
└── Views/
    ├── HelloWorld.cshtml
    └── Configure.cshtml
```

## Next Steps

Now that you've created your first plugin:

- [Plugin Structure](/plugin-development/plugin-structure) - Learn about file organization
- [Services & DI](/plugin-development/services) - Add business logic
- [Database](/plugin-development/database) - Store data
- [Admin UI](/plugin-development/admin-ui) - Build rich admin interfaces
