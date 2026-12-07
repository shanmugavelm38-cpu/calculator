Calculator files for D:\FWD\calculator\kathir

Copy this whole folder into:
  D:\FWD\calculator\kathir\calcapp\static\calculator

The folder contains:
  index.html          Calculator page
  calculator.css      Styles and responsive layout
  calculator.js       Calculator behavior
  calculator-mark.svg App icon image

Because the Django settings already point STATICFILES_DIRS to calcapp/static,
the page can be opened in the development server at:
  http://127.0.0.1:8000/static/calculator/index.html

It also works by opening index.html directly in a browser. The page uses no
external JavaScript libraries. Fonts load from Google Fonts when internet is
available, with system-font fallbacks.
