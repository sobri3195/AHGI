# Icons untuk AHGI QuickScreen

## Required Icons

Extension membutuhkan 4 ukuran icon:

- `icon16.png` - 16x16 pixels (toolbar)
- `icon32.png` - 32x32 pixels (toolbar retina)
- `icon48.png` - 48x48 pixels (extension management)
- `icon128.png` - 128x128 pixels (Chrome Web Store)

## Design Guidelines

### Color Scheme
- Primary: #667eea (Purple-blue gradient)
- Secondary: #764ba2 (Deep purple)
- Accent: #10b981 (Green for health)

### Logo Elements
- Medical cross atau stethoscope symbol
- TB awareness ribbon (optional)
- Clean, modern design
- Good contrast untuk visibility

## Temporary Icons

Untuk development/testing, buat icon sementara dengan:

### Option 1: Online Generator
1. Go to https://favicon.io/
2. Upload logo atau buat text icon
3. Download semua sizes
4. Rename sesuai requirement

### Option 2: Canva
1. Go to https://canva.com
2. Create custom size (128x128)
3. Design icon dengan AHGI branding
4. Export as PNG
5. Resize untuk sizes lainnya

### Option 3: Figma
1. Open Figma
2. Create 128x128 frame
3. Design icon
4. Export:
   - 0.125x → 16px
   - 0.25x → 32px
   - 0.375x → 48px
   - 1x → 128px

## Quick Test Icons

Untuk testing cepat, gunakan emoji atau solid color:

```javascript
// Temporary: Convert emoji to icon
// Use online tool: https://favicon.io/emoji-favicons/
// Emoji: 🏥 (hospital) atau 🔬 (microscope)
```

## Production Icons

Untuk production, hire designer atau:
- Contact AHGI design team
- Request dari tim branding
- Ensure high quality, professional look

## Icon Checklist

- [ ] icon16.png (16x16)
- [ ] icon32.png (32x32)
- [ ] icon48.png (48x48)
- [ ] icon128.png (128x128)
- [ ] All PNG format
- [ ] Transparent background
- [ ] Consistent design across sizes
- [ ] Good contrast
- [ ] Professional look

## Current Status

⚠️ **Icons belum ada** - Please add icons sebelum testing extension.

Temporary solution: Download icon pack dari https://www.flaticon.com/ dengan keyword "medical" atau "health screening".

