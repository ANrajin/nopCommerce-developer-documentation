# Troubleshooting

Solutions to common nopCommerce deployment issues.

## Installation Issues

### Database Connection Failed

**Symptoms:** Cannot connect to database during installation

**Solutions:**
1. Verify database server is running
2. Check connection string format
3. Ensure database user has proper permissions
4. For SQL Server, enable TCP/IP in Configuration Manager

### 500 Internal Server Error

**Check:**
1. Enable detailed errors in `web.config`:
```xml
<aspNetCore stdoutLogEnabled="true" stdoutLogFile=".\logs\stdout" />
```
2. Review logs in `.\logs\` folder
3. Check Windows Event Viewer

## Runtime Issues

### Slow Page Loads

1. Enable caching in Admin settings
2. Check database query performance
3. Review server resources (CPU, RAM)
4. Consider adding CDN for static files

### Out of Memory

1. Increase application pool memory limit
2. Review scheduled tasks frequency
3. Check for memory leaks in custom plugins

### SSL Certificate Errors

1. Verify certificate is valid and not expired
2. Check certificate chain is complete
3. Ensure intermediate certificates installed

## Common Error Codes

| Error | Cause | Solution |
|-------|-------|----------|
| 500.19 | Config error | Check web.config syntax |
| 502.5 | App startup failure | Check logs, verify .NET installed |
| 503 | App pool stopped | Restart app pool, check events |

## Getting Help

- Check nopCommerce logs: `App_Data\Logs\`
- Review [nopCommerce Forums](https://www.nopcommerce.com/boards)
- Submit GitHub issues for bugs
