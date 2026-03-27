## Difference between SPA and MPA.
**SPA** is a mechanism to render multiple pages in one page without reloading page and laod resources again from server
**MPA** is a traditional/old mechanism for loading pages from server in a separated request

## Explain MVC vs MVVM in the context of Angular.​
**MVC** Model-View-Controller Architecture pattern (Structure Files) where:
  - Model owns Data (like Interfaces or Model classes)
  - View owns Presentation (like HTML files)
  - Controller is Gateway between Client and Server Logic which serve and do server logic or redirect request to suitable serive

**MVVM** Model-View-ViewModel Architecture Pattern Where:
  - Model has same purpose as **MVC**
  - View also has same purpose as **MVC**
  - ViewModel like Controller in MVC responsible for orgranizing data and provide it to use them in View (.component.ts)

## Explain the purpose of .ts, .html, .css, .spec.ts in a component.
**.ts** -> components files (ViewModel) which provide all information for component like templateUri, StyleUri, name of component 
**.html** ->  view page in html (presentation file)
**.css** ->  css file for this specific component , angular via bundler as webpack create unique attribute for classes or styles to create scope for styles
**.spec** ->  files for testing

## Explain interpolation.

**interpolation** is a concept for injecting variable into something, in angular we inject variable in html tags/attributes
