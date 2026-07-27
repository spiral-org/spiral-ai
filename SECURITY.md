# Security Policy

## Reporting Vulnerabilities

If you discover a security vulnerability, please report it responsibly:

1. **Do NOT** open a public GitHub issue
2. Email the maintainer or use GitHub's private vulnerability reporting
3. Include: description, steps to reproduce, potential impact
4. Allow reasonable time for a fix before public disclosure

## Supported Versions

| Version | Supported |
|---------|-----------|
| 2.6.x   | Yes       |
| < 2.6   | No        |

## Security Best Practices

- Never commit bot tokens to git
- Use environment variables or `spiral.json` for secrets
- The web manager (`spiral web`) should only be accessed on localhost
- Set `SPIRAL_WEB_KEY` environment variable for API authentication
- Keep dependencies updated: `npm update`

## Web Server Security

The `spiral web` command starts a local management server. By default:
- It binds to localhost only
- No API key is required for local access
- Set `SPIRAL_WEB_KEY` to require authentication
- Never expose port 3000 to the public internet without authentication
