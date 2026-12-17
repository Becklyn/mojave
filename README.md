mojave
======

A library of commonly used JavaScript tools and helpers by Becklyn Studios.

UI Components
-------------


### Overlay Loader

A global loader, that adds an overlay to your app until the loading is finished.

#### Usage

1.  import the SCSS via `@import("~mojave/scss/overlay-loader/component")` into your project

2.  add the positioning SCSS into your default theme:

    ```scss
    @import "~mojave/scss/overlay-loader/positioning";
    
    .my-app {
        @include position-overlay-loader(10 /* <- this is the z-index */);
    }
    ```
    
3.  Use the JS component:

    ```js
    import {OverlayLoader} from "mojave/ui/OverlayLoader";
    
    export class FrontendLoader extends OverlayLoader
    {
        public constructor () {
            super(`<div class="loader-icon">My SVG</div>`);
        }
    }
    ```

 




Contributing / Development
--------------------------

Install all dependencies:

```bash
npm install
```

Then build the library:

```bash
npm run build
```

You can also start a watcher to continuously build the library:

```bash
npm run dev
```
