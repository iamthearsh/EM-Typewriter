# EM-Typewriter

![EM-Typewriter Banner](assets/images/banner.png)

Beautiful, lightweight typewriter effect library. Zero dependencies. Perfect for hero sections, branding, and landing pages.

## ✨ Features

- ⚡ **Lightweight** - Under 3KB minified
- 🎯 **Zero Dependencies** - Pure vanilla JavaScript
- 🔄 **Multiple Modes** - Loop, type-once, or delete
- 👁️ **Intersection Observer** - Starts when visible
- ✍️ **Blinking Cursor** - Customizable caret animation
- 🎨 **Themes Included** - Gradients, glow, dark mode
- 📱 **Responsive** - Works on all screen sizes
- 🌐 **Data Attributes** - No JavaScript needed to configure

## 🚀 Quick Start

### 1. Include the files

```html
<link rel="stylesheet" href="css/typewriter.css">
<script src="js/typewriter.js"></script>
```

### 2. Add the markup

```html
<span class="typewriter" 
      data-words='["Hello", "World", "Typewriter"]'
      data-speed="100"
      data-loop="true"></span>
```

That's it! 🎉

## 📋 Options

| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `data-words` | JSON Array | `["Hello"]` | Words to cycle through |
| `data-speed` | Number | `100` | Typing speed (ms) |
| `data-delay` | Number | `2000` | Pause between words (ms) |
| `data-loop` | Boolean | `false` | Loop through words |
| `data-once` | Boolean | `false` | Type once, no delete |
| `data-cursor` | Boolean | `true` | Show blinking cursor |

## 🎨 Built-in Styles

```html
<!-- Large text -->
<span class="typewriter typewriter-large" ...></span>

<!-- Extra large -->
<span class="typewriter typewriter-xl" ...></span>

<!-- Accent color (blue) -->
<span class="typewriter typewriter-accent" ...></span>

<!-- Gradient text -->
<span class="typewriter typewriter-gradient" ...></span>

<!-- Glow effect -->
<span class="typewriter typewriter-glow" ...></span>

<!-- Agency branding combo -->
<span class="typewriter typewriter-prefix" data-words='["Crafted by"]' ...></span>
<span class="typewriter typewriter-brand" data-words='["Your Brand"]' data-once="true"></span>
```

## 💻 JavaScript API

```javascript
// Manual initialization
const element = document.querySelector('.my-typewriter');
const typewriter = new EMTypewriter(element, {
    words: ['Hello', 'World'],
    speed: 100,
    delay: 2000,
    loop: true,
    once: false,
    cursor: true
});

// Methods
typewriter.stop();      // Stop typing
typewriter.reset();     // Reset to beginning
typewriter.restart();   // Reset and start again
```

## 🏢 Agency Branding Example

Perfect for footer credits:

```html
<div class="agency-brand">
    <span class="typewriter typewriter-prefix" 
          data-words='["Crafted by", "Designed by", "Powered by"]'
          data-loop="true"></span>
    <a href="https://yoursite.com" 
       class="typewriter typewriter-brand" 
       data-words='["Your Agency Name"]'
       data-once="true"></a>
</div>
```

## 📦 Installation Options

### CDN (coming soon)
```html
<link rel="stylesheet" href="https://unpkg.com/em-typewriter/css/typewriter.css">
<script src="https://unpkg.com/em-typewriter/js/typewriter.js"></script>
```

### NPM (coming soon)
```bash
npm install em-typewriter
```

### Download
Clone this repo and include the files in your project.

## 📋 Browser Support

- Chrome 51+
- Firefox 55+
- Safari 12.1+
- Edge 79+

## 📄 License

MIT License - see [LICENSE](LICENSE)

## 👤 Author

**Emrys** - [@iamthearsh](https://github.com/iamthearsh)

Inspired by Digital Marketing Blue agency branding.

---

Made with ❤️ by Emrys
