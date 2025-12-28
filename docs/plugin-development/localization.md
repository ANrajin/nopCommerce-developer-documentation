# Localization

Add multi-language support to your nopCommerce plugins.

## Adding Locale Resources

```csharp
// MyPlugin.cs
public override async Task InstallAsync()
{
    var localizationService = EngineContext.Current.Resolve<ILocalizationService>();

    await localizationService.AddOrUpdateLocaleResourceAsync(new Dictionary<string, string>
    {
        ["Plugins.Widgets.MyPlugin.Title"] = "My Plugin",
        ["Plugins.Widgets.MyPlugin.Settings.Enabled"] = "Enable plugin",
        ["Plugins.Widgets.MyPlugin.Settings.ApiKey"] = "API Key",
    });

    await base.InstallAsync();
}

public override async Task UninstallAsync()
{
    var localizationService = EngineContext.Current.Resolve<ILocalizationService>();
    await localizationService.DeleteLocaleResourcesAsync("Plugins.Widgets.MyPlugin");
    await base.UninstallAsync();
}
```

## Using Localized Strings

### In Controllers

```csharp
var title = await _localizationService.GetResourceAsync("Plugins.Widgets.MyPlugin.Title");
```

### In Views

```html
@inject ILocalizationService localizationService
<h1>@await localizationService.GetResourceAsync("Plugins.Widgets.MyPlugin.Title")</h1>
```

## Multi-Language Support

```csharp
var languages = await languageService.GetAllLanguagesAsync();

foreach (var language in languages)
{
    var resources = language.LanguageCulture switch
    {
        "de-DE" => new Dictionary<string, string> { ["Plugins.Widgets.MyPlugin.Title"] = "Mein Plugin" },
        "fr-FR" => new Dictionary<string, string> { ["Plugins.Widgets.MyPlugin.Title"] = "Mon Plugin" },
        _ => new Dictionary<string, string> { ["Plugins.Widgets.MyPlugin.Title"] = "My Plugin" }
    };
    
    foreach (var resource in resources)
        await localizationService.AddOrUpdateLocaleResourceAsync(resource.Key, resource.Value, language.Id);
}
```

## Best Practices

1. **Use consistent naming** - Follow `Plugins.{Type}.{Name}.{Key}` pattern
2. **Provide hints** - Add `.Hint` resources for complex fields
3. **Clean up on uninstall** - Delete resources when uninstalling
