import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/doto';
import './styles/base.css';
import './styles/portrait.css';
import './styles/decor.css';
import './styles/barre.css';
import './styles/poste.css';
import './styles/dossier.css';
import './styles/chlack.css';
import './styles/livraison.css';
import './styles/recrues.css';
import './styles/fin.css';
import './styles/panneaux.css';
import { App } from './ui/app';
import { trouve } from './ui/dom';

new App().monte(trouve(document, '#app'));
