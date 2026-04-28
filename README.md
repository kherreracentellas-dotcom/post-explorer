# Post Explorer — Angular App

## Versión
Node: 20.x | Angular: 19.x

## Instalación y ejecución
`npm install`
`ng serve`

## Estructura
App modular (AppModule + FeaturesModule) con 2 componentes comunicados vía @Input/@Output.
Utiliza DataService compartido que consume JSONPlaceholder con HttpClient y manejo de errores.
