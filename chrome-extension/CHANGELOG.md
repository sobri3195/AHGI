# Changelog

All notable changes to AHGI QuickScreen Chrome Extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-12

### Added
- 🎉 Initial release of AHGI QuickScreen
- 🎤 Cough audio upload and AI analysis
- 📷 Chest X-ray upload and AI analysis
- 📋 TB screening questionnaire (WHO standard)
- 📊 Mini dashboard with real-time statistics
- 🔔 Real-time notifications for high-risk cases
- 🔄 Auto-sync to backend API every 30 minutes
- 🏥 SATUSEHAT integration (optional)
- ⚙️ Settings/options page for configuration
- 📱 Responsive UI optimized for 400x600 popup
- 💾 Local storage for offline data (max 50 results)
- 🔐 Token-based authentication
- 📤 Export data to JSON
- 🗑️ Clear data functionality
- 📖 Comprehensive documentation (README, Installation, User Guide)
- 🎨 Modern, clean UI with gradient design
- 🚀 Background service worker for periodic tasks

### Features

#### Upload & Analysis
- Multi-format support for audio (MP3, WAV, M4A, OGG)
- Multi-format support for images (JPG, PNG, DICOM)
- Real-time AI analysis with risk scoring
- Risk levels: Low (0-40%), Medium (41-69%), High (≥70%)
- Instant results display

#### Dashboard
- Active Patients counter
- Adherence Rate monitoring
- High Risk Cases alert
- Color-coded statistics

#### Notifications
- Browser notifications for high-risk cases
- In-app notification panel
- Notification history (max 20)
- Priority levels (high/medium/low)
- Badge counter on extension icon

#### Sync
- Background sync every 30 minutes (configurable)
- Manual sync option
- Sync status indicator (Ready/Syncing/Synced/Error)
- Auto-purge synced data

#### SATUSEHAT Integration
- Optional integration with SATUSEHAT Kemkes
- FHIR R4 Observation format
- Organization ID mapping
- Token authentication

### Technical

#### Architecture
- Manifest V3 compliance
- Service Worker for background tasks
- Chrome Storage API for data persistence
- Alarms API for periodic sync

#### Permissions
- `storage`: Local data storage
- `notifications`: Browser notifications
- `alarms`: Background periodic tasks
- `host_permissions`: API access

#### Browser Support
- Chrome 88+
- Microsoft Edge 88+

### Documentation
- README.md: Complete feature documentation
- INSTALLATION.md: Step-by-step installation guide
- USER_GUIDE.md: Detailed user manual with workflows
- QUICK_START.md: 5-minute quick start guide
- CHANGELOG.md: Version history
- icons/README.md: Icon requirements and guidelines

### Security
- Token-based API authentication
- HTTPS required for production
- Content Security Policy enforced
- No sensitive data in local storage
- Encrypted token storage

## [Unreleased]

### Planned Features
- [ ] Offline mode with queue sync
- [ ] Patient history tracking
- [ ] Advanced analytics and trends
- [ ] Multi-language support (English, Indonesian)
- [ ] Report generation (PDF export)
- [ ] Team collaboration features
- [ ] Calendar integration for follow-ups
- [ ] Batch upload functionality
- [ ] Voice commands
- [ ] Dark mode
- [ ] Keyboard shortcuts
- [ ] QR code scanner for patient ID
- [ ] Integration with other health systems
- [ ] Mobile app companion
- [ ] Desktop notification improvements

### Future Enhancements
- [ ] AI model improvements
- [ ] Better error handling
- [ ] Performance optimizations
- [ ] Accessibility improvements (WCAG 2.1)
- [ ] More detailed analytics
- [ ] Customizable dashboard
- [ ] User preferences sync across devices
- [ ] Plugin system for extensions
- [ ] API rate limiting handling
- [ ] Retry mechanism for failed syncs

### Bug Fixes
- None yet (initial release)

## Version History

### Version Naming Convention
- **Major.Minor.Patch** (e.g., 1.0.0)
- **Major**: Breaking changes, major new features
- **Minor**: New features, backward compatible
- **Patch**: Bug fixes, minor improvements

### Release Schedule
- **Major releases**: Quarterly
- **Minor releases**: Monthly
- **Patch releases**: As needed (hotfixes)

## Support

For issues, feature requests, or questions:
- Email: support@ahgi.id
- GitHub Issues: https://github.com/ahgi/chrome-extension/issues
- Documentation: https://docs.ahgi.id

---

**Last Updated**: October 12, 2025

