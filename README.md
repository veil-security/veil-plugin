# MessageStyles Plugin

Client-side shell implementation powered by the VEIL engine.

> **Note**: This repository contains a client implementation using the VEIL engine. VEIL is a privacy layer technology that provides plausible deniability in text-based communication.

## Installation

### Method 1: Direct Download

1. Download the latest release from [Releases](https://github.com/veil-security/message-styles-plugin/releases)
2. Place in your client's plugins folder
3. Enable in settings
4. Configure your passphrase

### Method 2: Manual Build

```bash
git clone https://github.com/veil-security/message-styles-plugin.git
cd message-styles-plugin
pnpm install
pnpm build
```

## Configuration

1. Open plugin settings
2. Set your passphrase (minimum 8 characters)
3. Choose language preference (Auto/French/English)
4. Enable the plugin

## Usage

Once configured:
- **Send encrypted**: Messages are automatically encrypted
- **Receive encrypted**: Messages from contacts with same key are decrypted
- **Cover messages**: Others see natural-looking conversation

## Requirements

- Compatible client application
- Shared passphrase with communication partner
- Modern browser with Web Crypto API support

## Documentation

Full documentation available at [veil-docs](https://github.com/veil-security/veil-docs)

- [Getting Started](https://github.com/veil-security/veil-docs/blob/main/docs/getting-started.md)
- [Configuration](https://github.com/veil-security/veil-docs/blob/main/docs/configuration.md)
- [Security](https://github.com/veil-security/veil-docs/blob/main/docs/security.md)
- [FAQ](https://github.com/veil-security/veil-docs/blob/main/docs/faq.md)

## Support

For support, bug reports, or feature requests, please open an issue.

## License

Proprietary - See [LICENSE](LICENSE)

## Disclaimer

This software is provided for legitimate privacy purposes. Users are responsible for compliance with applicable laws and terms of service.
