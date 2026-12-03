/* Adaptel — Application mobile Intérimaire — maquette interactive
   Reprend toutes les fonctionnalités de l'espace web intérimaire (../../interimaire/)
   dans une app à 5 onglets : Accueil · Planning · Dispos · Revenus · Admin. */

/* =========================================================
   Icônes (style lucide)
   ========================================================= */
const ICONS = {
  home:'<path d="M3 9.5 12 3l9 6.5"/><path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10"/>',
  calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  calendarCheck:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  euro:'<path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/>',
  fileText:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  fileCheck:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
  bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  logOut:'<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
  briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  clock:'<path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/>',
  checkBig:'<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  mapPin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  chevronRight:'<path d="m9 18 6-6-6-6"/>',
  chevronLeft:'<path d="m15 18-6-6 6-6"/>',
  arrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  wallet:'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3h-5a2 2 0 0 0 0 4h5a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2Z"/><path d="M3 7v11a2 2 0 0 0 2 2h14"/>',
  phone:'<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  externalLink:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  alertTriangle:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  car:'<path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L19 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
  messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  download:'<path d="M12 15V3"/><path d="m7 10 5 5 5-5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
  navigation:'<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  sparkles:'<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
  banknote:'<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  shirt:'<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  smartphone:'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  refresh:'<path d="M21 12a9 9 0 0 1-15.3 6.4L3 15"/><path d="M3 12a9 9 0 0 1 15.3-6.4L21 9"/><path d="M21 3v6h-6"/><path d="M3 21v-6h6"/>',
  monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  pen:'<path d="M12 20h9"/><path d="M16.38 3.62a1 1 0 0 1 3 3L7.37 18.64a2 2 0 0 1-.86.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.86z"/>',
  hand:'<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
};
function icon(name, cls, filled){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls || 'w-[18px] h-[18px]'}" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/* =========================================================
   Données de démonstration (identiques à la version web)
   ========================================================= */
const TODAY = '2026-09-23';
const AGENCE_TEL = '0100000000';

const MISSIONS = [
  { id:'m1', statut:'proposee', qualification:'FLEXI SOUS-CHEF', etablissement:'Hyatt Regency Paris Étoile', dateDebut:'2026-09-28', dateFin:'2026-09-28', horaireDebut:'09:00', horaireFin:'17:00', lieu:'203 rue de Vaugirard, 75015 Paris', taux:13.10, tenue:'Tenue noire fournie sur place', consignes:'Se présenter à l’accueil du personnel 15 min avant le service.' },
  { id:'m2', statut:'proposee', qualification:'FLEXI HÔTE/HÔTESSE', etablissement:'Novotel Paris Vaugirard', dateDebut:'2026-10-03', dateFin:'2026-10-03', horaireDebut:'15:00', horaireFin:'23:00', lieu:'257 rue de Vaugirard, 75015 Paris', taux:12.50, tenue:'Tenue professionnelle sombre (non fournie)', consignes:'Accueil clientèle événementielle. Anglais courant requis.' },
  { id:'m3', statut:'validee', qualification:'CHEF DE RANG', etablissement:'Hyatt Regency Paris Étoile', dateDebut:'2026-10-04', dateFin:'2026-10-04', horaireDebut:'08:00', horaireFin:'17:00', lieu:'203 rue de Vaugirard, 75015 Paris', taux:12.31, tenue:'Tenue de service fournie par l’établissement', consignes:'Service petit-déjeuner puis banquet midi. Pointeuse badge n°4.' },
  { id:'m4', statut:'validee', qualification:'FLEXI HOUSEKEEPING', etablissement:'Hyatt Regency Paris Madeleine', dateDebut:'2026-09-30', dateFin:'2026-09-30', horaireDebut:'07:00', horaireFin:'15:00', lieu:'24 boulevard Malesherbes, 75008 Paris', taux:11.88, tenue:'Tenue technique fournie par Adaptel', consignes:'Chariot et matériel fournis. Passage obligatoire au local linge avant prise de poste.' },
  { id:'m5', statut:'validee', qualification:'FLEXI BANQUET', etablissement:'Hyatt Regency Paris Étoile', dateDebut:'2026-10-09', dateFin:'2026-10-09', horaireDebut:'18:00', horaireFin:'02:00', lieu:'203 rue de Vaugirard, 75015 Paris', taux:12.31, tenue:'Tenue noire fournie sur place', consignes:'Service soirée gala, 220 couverts.' },
  { id:'m6', statut:'validee', qualification:'FLEXI HOUSEKEEPING', etablissement:'Hyatt Regency Paris Madeleine', dateDebut:'2026-10-12', dateFin:'2026-10-12', horaireDebut:'07:00', horaireFin:'15:00', lieu:'24 boulevard Malesherbes, 75008 Paris', taux:11.88, tenue:'Tenue technique fournie par Adaptel', consignes:'' },
  { id:'m7', statut:'validee', qualification:'FLEXI SOUS-CHEF', etablissement:'Novotel Paris Vaugirard', dateDebut:'2026-10-15', dateFin:'2026-10-15', horaireDebut:'09:00', horaireFin:'17:00', lieu:'257 rue de Vaugirard, 75015 Paris', taux:13.10, tenue:'Tenue noire fournie sur place', consignes:'' },
  { id:'m8', statut:'terminee', qualification:'FLEXI HOUSEKEEPING', etablissement:'Hyatt Regency Paris Madeleine', dateDebut:'2026-09-16', dateFin:'2026-09-16', horaireDebut:'07:00', horaireFin:'15:00', lieu:'24 boulevard Malesherbes, 75008 Paris', taux:11.88, tenue:'Tenue technique fournie par Adaptel', consignes:'', releveValide:true, heuresValidees:'07:00–15:00', montant:95.04 },
  { id:'m9', statut:'terminee', qualification:'CHEF DE RANG', etablissement:'Hyatt Regency Paris Étoile', dateDebut:'2026-09-11', dateFin:'2026-09-11', horaireDebut:'08:00', horaireFin:'17:00', lieu:'203 rue de Vaugirard, 75015 Paris', taux:12.31, tenue:'Tenue de service fournie par l’établissement', consignes:'', releveValide:true, heuresValidees:'08:00–17:00', montant:110.79, evaluation:{ note:5, commentaire:'Équipe très accueillante, consignes claires dès l’arrivée.', date:'2026-09-12' } },
  { id:'m10', statut:'terminee', qualification:'FLEXI BANQUET', etablissement:'Hyatt Regency Paris Étoile', dateDebut:'2026-09-04', dateFin:'2026-09-04', horaireDebut:'18:00', horaireFin:'02:00', lieu:'203 rue de Vaugirard, 75015 Paris', taux:12.31, tenue:'Tenue noire fournie sur place', consignes:'', releveValide:true, heuresValidees:'18:00–01:30', montant:92.33, evaluation:{ note:3, commentaire:'', date:'2026-09-05' } },
  { id:'m11', statut:'terminee', qualification:'FLEXI HÔTE/HÔTESSE', etablissement:'Novotel Paris Vaugirard', dateDebut:'2026-08-27', dateFin:'2026-08-27', horaireDebut:'15:00', horaireFin:'23:00', lieu:'257 rue de Vaugirard, 75015 Paris', taux:12.50, tenue:'Tenue professionnelle sombre (non fournie)', consignes:'', releveValide:true, heuresValidees:'15:00–23:00', montant:100.00 },
  { id:'m12', statut:'annulee', qualification:'FLEXI SOUS-CHEF', etablissement:'Novotel Paris Vaugirard', dateDebut:'2026-09-20', dateFin:'2026-09-20', horaireDebut:'09:00', horaireFin:'17:00', lieu:'257 rue de Vaugirard, 75015 Paris', taux:13.10, tenue:'Tenue noire fournie sur place', consignes:'', annulePar:'Client' }
];
const STATUT_LABEL = { proposee:'Proposée', validee:'Confirmée', terminee:'Terminée', annulee:'Annulée' };

let DISPO_ENTRIES = [
  { id:'d1', type:'dispo', recurrence:'hebdomadaire', jours:['Lun','Mar','Mer','Jeu','Ven'], heureDebut:'11:00', heureFin:'15:00' },
  { id:'d2', type:'indispo', date:'2026-09-26', recurrence:'aucune', motif:'Rendez-vous médical' },
  { id:'d3', type:'indispo', date:'2026-10-02', recurrence:'aucune', motif:'Indisponibilité personnelle' }
];
const AUTO_INDISPO = [
  { date:'2026-09-27', label:'Repos hebdomadaire — 7ᵉ jour consécutif' },
  { date:'2026-10-04', label:'Repos hebdomadaire — 7ᵉ jour consécutif' },
  { date:'2026-10-10', label:'Repos minimum de 11 h non respecté avec la mission de la veille' }
];

let DEMANDES = [
  { id:'r1', type:'Acompte', date:'2026-09-18', statut:'traite' },
  { id:'r2', type:'Attestation de travail', date:'2026-09-10', statut:'traite' },
  { id:'r3', type:'Attestation ASSEDIC', date:'2026-09-21', statut:'en_cours' }
];
const DEMARCHES = [
  { type:'Acompte', desc:'Sur missions effectuées et relevés validés', icon:'banknote', tone:'st-bad' },
  { type:'Attestation ASSEDIC', desc:'Justificatif pour France Travail', icon:'fileText', tone:'st-info' },
  { type:'Attestation de travail', desc:'Justifie votre activité chez Adaptel', icon:'fileCheck', tone:'st-validee' },
  { type:'Certificat de travail', desc:'Remis en fin de collaboration', icon:'award', tone:'st-terminee' }
];

// Contrats de mission en attente de signature sur Coffreo (signature hors application).
// À signer au plus tard 2 jours ouvrés après le début de la mission.
const CONTRATS = ['m8', 'm4', 'm3'];
const contratsASigner = () => CONTRATS.map(findM).filter(Boolean)
  .filter(m => m.statut === 'validee' || m.statut === 'terminee').sort(byDate)
  .map(m => ({ m, urgent: m.dateDebut < addDays(TODAY, -1) }));

let NOTIFS = [
  { id:'n0', icon:'pen', tone:'st-bad', title:'Contrat à signer', text:'Votre contrat FLEXI HOUSEKEEPING du 16 sept. n’est pas signé. Signez-le sur Coffreo.', time:'Il y a 1 h', unread:true, go:() => openContrats() },
  { id:'n1', icon:'briefcase', tone:'st-proposee', title:'Nouvelle mission proposée', text:'FLEXI SOUS-CHEF · Hyatt Regency Paris Étoile · lun. 28 sept.', time:'Il y a 2 h', unread:true, go:() => openMission('m1') },
  { id:'n2', icon:'calendarCheck', tone:'st-proposee', title:'Confirmez vos disponibilités', text:'Semaine du 28 sept. au 4 oct. — 2 semaines sur 4 sans validation.', time:'Ce matin', unread:true, go:() => goDispoWeek('2026-09-28') },
  { id:'n3', icon:'euro', tone:'st-validee', title:'Relevé d’heures validé', text:'FLEXI HOUSEKEEPING du 16 sept. — 95,04 € ajoutés à vos revenus.', time:'Hier', unread:false, go:() => setTab('revenus') },
  { id:'n4', icon:'star', tone:'st-terminee', title:'Comment s’est passée votre mission ?', text:'Notez FLEXI HOUSEKEEPING du 16 sept. chez Hyatt Regency Paris Madeleine.', time:'17 sept.', unread:false, go:() => openMission('m8') },
  { id:'n5', icon:'fileCheck', tone:'st-info', title:'Demande traitée', text:'Votre demande d’acompte a été traitée par votre agence.', time:'18 sept.', unread:false, go:() => setTab('admin') }
];

const S = {
  tab:'accueil', stack:[],
  planMode:'agenda', cal:{ y:2026, m:8 }, selDay:TODAY, histFilter:'toutes', q:'',
  dispoWeek:'2026-09-28', dispoValidated:{},
  rev:{ y:2026, m:8 },
  profil:{ vehicule:true, photo:null, dept:'restauration', push:true }
};

/* =========================================================
   Utilitaires
   ========================================================= */
const $ = s => document.querySelector(s);
const MONTHS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const DOW = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
const DOW_LONG = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const WEEK = ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
const MONTHS_SHORT = ['janv','févr','mars','avr','mai','juin','juil','août','sept','oct','nov','déc'];
const pad = n => String(n).padStart(2, '0');
const D = iso => new Date(iso + 'T00:00:00');
const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (iso, n) => { const d = D(iso); d.setDate(d.getDate() + n); return isoOf(d); };
const mondayOf = iso => addDays(iso, -((D(iso).getDay() + 6) % 7));
const daysBetween = (a, b) => Math.round((D(b) - D(a)) / 86400000);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const fmtLong = iso => D(iso).toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long' });
const fmtShort = iso => D(iso).toLocaleDateString('fr-FR', { weekday:'short', day:'numeric', month:'short' }).replace(/\./g, '');
const fmtDM = iso => D(iso).toLocaleDateString('fr-FR', { day:'numeric', month:'short' }).replace(/\./g, '');
const euro = n => n.toLocaleString('fr-FR', { minimumFractionDigits:2, maximumFractionDigits:2 }) + ' €';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const uid = () => 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const byDate = (a, b) => a.dateDebut.localeCompare(b.dateDebut);
const findM = id => MISSIONS.find(m => m.id === id);
const mapsUrl = m => 'https://maps.google.com/?q=' + encodeURIComponent(m.lieu);
function hoursOf(range){
  const [a, b] = range.split(/[–-]/).map(s => s.trim());
  const [h1, m1] = a.split(':').map(Number), [h2, m2] = b.split(':').map(Number);
  let d = (h2 * 60 + m2) - (h1 * 60 + m1); if(d <= 0) d += 1440;
  return d / 60;
}
const fmtH = h => h % 1 ? `${Math.floor(h)} h ${pad(Math.round((h % 1) * 60))}` : `${h} h`;
function relDay(iso){
  const n = daysBetween(TODAY, iso);
  if(n === 0) return 'Aujourd’hui';
  if(n === 1) return 'Demain';
  if(n === -1) return 'Hier';
  return n > 0 ? `Dans ${n} jours` : `Il y a ${-n} jours`;
}
function tap(){ try{ navigator.vibrate && navigator.vibrate(8); }catch(e){} }

/* =========================================================
   Navigation
   ========================================================= */
const TABS = [
  { k:'accueil', l:'Accueil', i:'home' },
  { k:'planning', l:'Planning', i:'calendar' },
  { k:'dispos', l:'Dispos', i:'calendarCheck' },
  { k:'revenus', l:'Revenus', i:'wallet' },
  { k:'admin', l:'Admin', i:'fileText' }
];
function setTab(k){
  closeSheet();
  const same = S.tab === k && !S.stack.length;
  S.tab = k; S.stack = [];
  if(same){ const sc = $('#view .scroll'); if(sc) sc.scrollTo({ top:0, behavior:'smooth' }); return; }
  tap(); render('fade');
}
function push(name){ closeSheet(); S.stack.push({ name }); render('push'); }
function back(){ S.stack.pop(); render('pop'); }
function goDispoWeek(ws){ S.dispoWeek = ws; S.tab = 'dispos'; S.stack = []; closeSheet(); render('fade'); }
/* Disponibilités obligatoires : tant que la semaine prochaine n'est pas validée, l'application est verrouillée
   (tout est flouté) sauf l'onglet Dispos. */
const dispoWeekDue = () => mondayOf(addDays(TODAY, 7));
const dispoLocked = () => !S.dispoValidated[dispoWeekDue()];
const screenLocked = () => dispoLocked() && (S.stack.length > 0 || S.tab !== 'dispos');
function gateHTML(){
  const ws = dispoWeekDue();
  return `<div class="gate"><div class="card gate-card">
    <div class="icon-tile mx-auto" style="background:var(--warn);color:#fff">${icon('calendarCheck', 'w-[22px] h-[22px]')}</div>
    <p class="text-[19px] font-extrabold mt-4 leading-tight">Renseignez vos disponibilités</p>
    <p class="sub text-[13.5px] mt-2">Étape obligatoire pour accéder à l’application. Confirmez vos disponibilités de la semaine du <b class="text-[var(--text-primary)]">${fmtDM(ws)} au ${fmtDM(addDays(ws, 6))}</b> : sans elles, les équipes planning ne peuvent pas vous proposer de missions.</p>
    <button class="btn btn-primary w-full mt-5" onclick="goDispoWeek('${ws}')">${icon('calendarCheck', 'w-[18px] h-[18px]')} Renseigner mes dispos</button>
  </div></div>`;
}
function goHistorique(filter){ S.planMode = 'historique'; S.histFilter = filter || 'toutes'; S.q = ''; S.tab = 'planning'; S.stack = []; closeSheet(); render('fade'); }

function render(anim){
  const view = $('#view');
  const top = S.stack[S.stack.length - 1];
  const key = top ? top.name : S.tab;
  const prev = view.firstElementChild;
  const keep = prev && prev.dataset.key === key && !anim;
  const st = keep && prev.querySelector('.scroll') ? prev.querySelector('.scroll').scrollTop : 0;
  const html = top ? PUSHED[top.name]() : SCREENS[S.tab]();
  const locked = screenLocked();
  view.innerHTML = `<section class="screen ${anim ? 'anim-' + anim : ''} ${locked ? 'locked' : ''}" data-key="${key}" ${locked ? 'inert aria-hidden="true"' : ''}>${html}</section>${locked ? gateHTML() : ''}`;
  if(keep && view.querySelector('.scroll')) view.querySelector('.scroll').scrollTop = st;
  renderTabbar();
  bindSwipeCards(view);
  if(!keep){ const c = view.querySelector('.swipe-card'); if(c) setTimeout(() => nudgeCard(c), 650); }
  view.querySelectorAll('[data-hswipe]').forEach(el => bindHSwipe(el, window[el.dataset.hswipe]));
}

function renderTabbar(){
  const props = MISSIONS.filter(m => m.statut === 'proposee').length;
  const weekTodo = dispoLocked();
  const active = S.stack.length ? null : S.tab;
  $('#tabbar').innerHTML = TABS.map(t => `
    <button class="tab ${t.k === active || (!active && t.k === S.tab) ? 'active' : ''} ${weekTodo && t.k !== 'dispos' ? 'locked' : ''}" onclick="setTab('${t.k}')" aria-label="${t.l}">
      <span class="ic">${icon(t.i, 'w-[22px] h-[22px]')}</span>${t.l}
      ${t.k === 'accueil' && props ? `<span class="nb">${props}</span>` : ''}
      ${t.k === 'dispos' && weekTodo ? '<span class="ndot"></span>' : ''}
      ${t.k === 'admin' && contratsASigner().length ? `<span class="nb">${contratsASigner().length}</span>` : ''}
    </button>`).join('');
}

/* =========================================================
   Briques d'interface
   ========================================================= */
function dateBlock(iso, statut, sm){
  const d = D(iso);
  return `<div class="date-block st-${statut} ${sm ? 'sm' : ''}"><span class="dw">${DOW[d.getDay()]}</span><span class="dd">${d.getDate()}</span><span class="dm">${MONTHS_SHORT[d.getMonth()]}</span></div>`;
}
const pill = statut => `<span class="pill st-${statut}">${STATUT_LABEL[statut]}</span>`;
function starsHTML(note, cls){
  return [1,2,3,4,5].map(i => `<span style="color:${i <= note ? '#f59e0b' : 'var(--border-strong)'}">${icon('star', cls || 'w-3.5 h-3.5', i <= note)}</span>`).join('');
}
function avatarHTML(size){
  return `<span class="avatar" style="width:${size}px;height:${size}px;font-size:${Math.round(size * .36)}px">${S.profil.photo ? `<img src="${S.profil.photo}" alt="">` : 'TY'}</span>`;
}
const backHdr = (title, right) => `<header class="hdr hdr-back"><button class="icon-btn" onclick="back()" aria-label="Retour">${icon('chevronLeft', 'w-6 h-6')}</button><h2 class="flex-1 text-center text-[17px] font-bold">${title}</h2><div class="w-[42px] flex justify-end">${right || ''}</div></header>`;

function missionRow(m){
  const noter = m.statut === 'terminee' && !m.evaluation;
  return `<button class="card press flex items-center gap-3 p-3 w-full text-left" onclick="openMission('${m.id}')">
    ${dateBlock(m.dateDebut, m.statut, true)}
    <div class="flex-1 min-w-0">
      <p class="font-bold text-[14.5px] truncate">${m.qualification}</p>
      <p class="text-[13px] text-secondary truncate">${m.etablissement}</p>
      <div class="flex items-center gap-2 mt-1.5 text-[12.5px]">
        <span class="inline-flex items-center gap-1 font-semibold brand-text">${icon('clock', 'w-3.5 h-3.5')}${m.horaireDebut}–${m.horaireFin}</span>
        ${m.statut === 'terminee'
          ? (m.evaluation ? `<span class="inline-flex">${starsHTML(m.evaluation.note, 'w-3 h-3')}</span>` : '')
          : ''}
      </div>
    </div>
    <div class="flex flex-col items-end gap-1.5 shrink-0">
      ${noter ? `<span class="pill st-proposee">${icon('star', 'w-3 h-3', true)} À noter</span>` : pill(m.statut)}
      <span class="text-secondary">${icon('chevronRight', 'w-4 h-4')}</span>
    </div>
  </button>`;
}

/* =========================================================
   ÉCRAN — Accueil
   ========================================================= */
function screenAccueil(){
  const props = MISSIONS.filter(m => m.statut === 'proposee').sort(byDate);
  const next = MISSIONS.filter(m => m.statut === 'validee' && m.dateDebut >= TODAY).sort(byDate)[0];
  const unread = NOTIFS.filter(n => n.unread).length;
  const aNoter = MISSIONS.filter(m => m.statut === 'terminee' && !m.evaluation).length;
  const rev = revenusOf('2026-09');
  const ws = mondayOf(addDays(TODAY, 7));
  const weekTodo = !S.dispoValidated[ws];

  return `
  <header class="hdr pt-2">
    <button onclick="push('profil')" aria-label="Mon profil" class="press">${avatarHTML(46)}</button>
    <div class="flex-1 min-w-0">
      <p class="text-[13px] text-secondary">${cap(fmtLong(TODAY))}</p>
      <p class="text-[22px] font-extrabold leading-tight tracking-tight">Bonjour Thomas</p>
    </div>
    <button class="icon-btn filled" onclick="push('notifs')" aria-label="Notifications">${icon('bell', 'w-[21px] h-[21px]')}${unread ? `<span class="nb">${unread}</span>` : ''}</button>
  </header>
  <div class="scroll">

    ${contratsCard()}

    ${weekTodo ? `
    <button class="card press w-full text-left p-4 flex items-center gap-3.5" style="border-color:rgba(245,158,11,.45);background:linear-gradient(0deg,var(--warn-bg),var(--warn-bg)),var(--surface-elevated)" onclick="goDispoWeek('${ws}')">
      <div class="icon-tile" style="background:var(--warn);color:#fff">${icon('calendarCheck', 'w-[22px] h-[22px]')}</div>
      <div class="flex-1 min-w-0">
        <p class="font-bold text-[15px]" style="color:var(--warn-fg)">Confirmez vos dispos</p>
        <p class="text-[13px]" style="color:var(--warn-fg);opacity:.85">Semaine du ${fmtDM(ws)} au ${fmtDM(addDays(ws, 6))}</p>
        <div class="flex items-center gap-2 mt-2"><span class="steps"><i class="on"></i><i class="on"></i><i></i><i></i></span><span class="text-[11.5px] font-semibold" style="color:var(--warn-fg)">2/4 sem. sans validation</span></div>
      </div>
      <span style="color:var(--warn-fg)">${icon('chevronRight', 'w-5 h-5')}</span>
    </button>
    <p class="sub px-1 mt-2">À 4 semaines consécutives sans validation, votre profil passe « Absent » et n’est plus proposé par les équipes planning.</p>` : ''}

    <div class="section-title"><span>À confirmer ${props.length ? `<span class="pill st-brand ml-1" style="height:20px">${props.length}</span>` : ''}</span>
      <a class="link inline-flex items-center gap-1" href="tel:${AGENCE_TEL}">${icon('phone', 'w-4 h-4')} Agence</a></div>
    ${props.length ? `
      <div class="flex flex-col gap-3">${props.map(proposalCard).join('')}</div>`
    : `<div class="card empty"><div class="ei" style="background:var(--ok-bg);color:var(--ok-fg)">${icon('checkBig', 'w-6 h-6')}</div><p class="font-bold">Tout est à jour</p><p class="sub mt-1">Aucune proposition en attente. Vous serez notifié dès qu’une mission vous est positionnée.</p></div>`}

    ${next ? `
    <div class="section-title"><span>Prochaine mission</span><button class="link" onclick="S.planMode='agenda'; S.selDay='${next.dateDebut}'; S.cal={y:${D(next.dateDebut).getFullYear()},m:${D(next.dateDebut).getMonth()}}; setTab('planning')">Planning</button></div>
    <div class="hero press" onclick="openMission('${next.id}')" role="button">
      <div class="flex items-center justify-between relative z-[1]">
        <span class="hero-chip">${icon('clock', 'w-3.5 h-3.5')} ${relDay(next.dateDebut)}</span>
        ${icon('chevronRight', 'w-5 h-5 opacity-80')}
      </div>
      <p class="text-[13px] opacity-85 mt-3 relative z-[1]">${cap(fmtLong(next.dateDebut))} · ${next.horaireDebut} → ${next.horaireFin}</p>
      <p class="text-[21px] font-extrabold leading-tight mt-0.5 relative z-[1]">${next.qualification}</p>
      <p class="text-[14px] opacity-90 relative z-[1]">${next.etablissement}</p>
      <p class="text-[13px] opacity-80 mt-1 flex items-center gap-1 relative z-[1]">${icon('mapPin', 'w-3.5 h-3.5')} ${next.lieu}</p>
      <div class="grid grid-cols-2 gap-2 mt-4 relative z-[1]">
        <a class="btn btn-glass btn-sm" href="${mapsUrl(next)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${icon('navigation', 'w-4 h-4')} Itinéraire</a>
        <button class="btn btn-glass btn-sm" onclick="event.stopPropagation(); downloadFiche('${next.id}')">${icon('download', 'w-4 h-4')} Fiche liaison</button>
      </div>
    </div>` : ''}

    <div class="grid grid-cols-2 gap-3 mt-3">
      <button class="card press p-4 text-left" onclick="setTab('revenus')">
        <div class="flex items-center justify-between"><span class="icon-tile sm st-validee">${icon('wallet', 'w-[18px] h-[18px]')}</span><span class="text-secondary">${icon('arrowRight', 'w-4 h-4')}</span></div>
        <p class="text-[21px] font-extrabold mt-3 tracking-tight">${euro(rev.total)}</p>
        <p class="sub">En attente de paiement · sept.</p>
      </button>
      <button class="card press p-4 text-left" onclick="goHistorique('${aNoter ? 'anoter' : 'terminee'}')">
        <div class="flex items-center justify-between"><span class="icon-tile sm st-proposee">${icon('star', 'w-[18px] h-[18px]')}</span><span class="text-secondary">${icon('arrowRight', 'w-4 h-4')}</span></div>
        <p class="text-[21px] font-extrabold mt-3 tracking-tight">${aNoter || MISSIONS.filter(m => m.statut === 'terminee').length}</p>
        <p class="sub">${aNoter ? `Mission${aNoter > 1 ? 's' : ''} à noter` : 'Missions terminées'}</p>
      </button>
    </div>

    <div class="section-title"><span>Raccourcis</span></div>
    <div class="grid grid-cols-4 gap-2">
      ${[
        ['calendar', 'Planning', "S.planMode='agenda'; setTab('planning')"],
        ['calendarCheck', 'Mes dispos', "setTab('dispos')"],
        ['banknote', 'Acompte', "openRequest('Acompte')"],
        ['folder', 'Coffreo', "openContrats()", contratsASigner().length]
      ].map(([ic, l, fn, nb]) => `<button class="flex flex-col items-center gap-1.5 press" onclick="${fn}"><span class="icon-tile card relative" style="width:56px;height:56px;border-radius:18px;color:var(--brand-primary)">${icon(ic, 'w-6 h-6')}${nb ? `<span class="nb" style="top:-5px;right:-5px">${nb}</span>` : ''}</span><span class="text-[12px] font-semibold">${l}</span></button>`).join('')}
    </div>
  </div>`;
}

function proposalCard(m){
  return `<div class="swipe-wrap" data-id="${m.id}">
    <div class="swipe-bg"><span class="sb-ok">${icon('check', 'w-5 h-5')} Accepter</span><span class="sb-no">Refuser ${icon('x', 'w-5 h-5')}</span></div>
    <article class="swipe-card card" data-id="${m.id}" onclick="if(!this.moved) openMission('${m.id}')">
      <div class="flex gap-3.5 p-4 pb-3">
        ${dateBlock(m.dateDebut, 'proposee')}
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2"><p class="font-bold text-[15.5px] leading-snug">${m.qualification}</p><span class="text-[11.5px] font-semibold text-secondary shrink-0 mt-0.5">${relDay(m.dateDebut)}</span></div>
          <p class="text-[13px] text-secondary truncate">${m.etablissement}</p>
          <div class="meta">
            <span class="strong">${icon('clock', 'w-3.5 h-3.5')}${m.horaireDebut}–${m.horaireFin}</span>
            <span class="money">${m.taux.toFixed(2).replace('.', ',')} €/h</span>
          </div>
        </div>
      </div>
      <div class="swipe-foot" aria-hidden="true">
        <span class="sf-no">${icon('chevronLeft', 'w-4 h-4')}${icon('chevronLeft', 'w-4 h-4 -ml-2.5')} Refuser</span>
        <span class="sf-ok">Accepter ${icon('chevronRight', 'w-4 h-4')}${icon('chevronRight', 'w-4 h-4 -ml-2.5')}</span>
      </div>
    </article>
  </div>`;
}

/* ---------- Réponse aux propositions ---------- */
function respond(id, action){
  const m = findM(id); if(!m) return;
  const prev = { statut:m.statut, annulePar:m.annulePar };
  if(action === 'accept'){ m.statut = 'validee'; }
  else { m.statut = 'annulee'; m.annulePar = 'vous'; }
  tap(); render();
  toast(action === 'accept'
      ? `<b>${m.qualification}</b> acceptée · ajoutée à votre planning`
      : `Mission <b>${m.qualification}</b> refusée`,
    { type: action === 'accept' ? 'success' : 'default', undo:() => { Object.assign(m, prev); render(); } });
}
function actCard(id, action){
  const card = document.querySelector(`.swipe-card[data-id="${id}"]`);
  if(card) flyOut(card, action === 'accept' ? 1 : -1, () => respond(id, action));
  else { closeSheet(); respond(id, action); }
}
function flyOut(card, dir, cb){
  const wrap = card.parentElement, bg = wrap.querySelector('.swipe-bg');
  bg.dataset.dir = dir > 0 ? 'ok' : 'no'; bg.style.opacity = 1;
  card.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1), opacity .3s';
  card.style.transform = `translateX(${dir * 115}%) rotate(${dir * 6}deg)`;
  card.style.opacity = '0';
  setTimeout(() => {
    wrap.style.height = wrap.offsetHeight + 'px'; wrap.style.overflow = 'hidden';
    wrap.style.transition = 'height .26s ease, opacity .2s';
    requestAnimationFrame(() => { wrap.style.height = '0px'; wrap.style.opacity = '0'; });
    setTimeout(cb, 260);
  }, 240);
}
/* Démonstration du geste : la carte glisse un peu à droite puis à gauche et laisse voir l'action */
function nudgeCard(card){
  if(!card.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const wrap = card.parentElement, bg = wrap.querySelector('.swipe-bg');
  wrap.classList.add('nudging');
  const a = card.animate([
    { transform:'translateX(0)' },
    { transform:'translateX(72px) rotate(1.5deg)', offset:.22 },
    { transform:'translateX(72px) rotate(1.5deg)', offset:.36 },
    { transform:'translateX(0)', offset:.5 },
    { transform:'translateX(-72px) rotate(-1.5deg)', offset:.72 },
    { transform:'translateX(-72px) rotate(-1.5deg)', offset:.86 },
    { transform:'translateX(0)' }
  ], { duration:2000, easing:'cubic-bezier(.45,0,.25,1)' });
  bg.dataset.dir = 'ok'; bg.style.transition = 'opacity .25s'; bg.style.opacity = 1;
  setTimeout(() => { bg.dataset.dir = 'no'; }, 1000);
  a.onfinish = a.oncancel = () => { bg.style.opacity = 0; bg.style.transition = ''; wrap.classList.remove('nudging'); };
  card.addEventListener('pointerdown', () => a.cancel(), { once:true });
}
function bindSwipeCards(root){
  root.querySelectorAll('.swipe-card').forEach(card => {
    const wrap = card.parentElement, bg = wrap.querySelector('.swipe-bg');
    let x0 = 0, y0 = 0, dx = 0, active = false, lock = null;
    card.addEventListener('pointerdown', e => {
      if(e.target.closest('button')) return;
      x0 = e.clientX; y0 = e.clientY; dx = 0; active = true; lock = null; card.moved = false;
    });
    card.addEventListener('pointermove', e => {
      if(!active) return;
      const mx = e.clientX - x0, my = e.clientY - y0;
      if(lock === null && (Math.abs(mx) > 8 || Math.abs(my) > 8)){
        lock = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
        if(lock === 'x'){ card.setPointerCapture(e.pointerId); card.classList.add('dragging'); }
      }
      if(lock !== 'x') return;
      dx = mx; card.moved = true;
      card.style.transform = `translateX(${dx}px) rotate(${dx / 45}deg)`;
      bg.dataset.dir = dx > 0 ? 'ok' : 'no';
      bg.style.opacity = Math.min(1, Math.abs(dx) / 70);
      const armed = Math.abs(dx) > 100;
      if(armed && !wrap.classList.contains('armed')) tap();
      wrap.classList.toggle('armed', armed);
    });
    const end = () => {
      if(!active) return; active = false;
      card.classList.remove('dragging'); wrap.classList.remove('armed');
      if(lock === 'x' && Math.abs(dx) > 100){
        const id = card.dataset.id, act = dx > 0 ? 'accept' : 'decline';
        flyOut(card, dx > 0 ? 1 : -1, () => respond(id, act));
      } else { card.style.transform = ''; bg.style.opacity = 0; }
      setTimeout(() => { card.moved = false; }, 60);
    };
    card.addEventListener('pointerup', end);
    card.addEventListener('pointercancel', end);
  });
}
/* Swipe horizontal générique (changer de mois / de semaine) */
function bindHSwipe(el, fn){
  if(typeof fn !== 'function') return;
  let x0 = null, y0 = 0;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive:true });
  el.addEventListener('touchend', e => {
    if(x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if(Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) fn(dx < 0 ? 1 : -1);
  });
}

/* =========================================================
   Détail mission (bottom sheet)
   ========================================================= */
let evalDraft = 0;
function infoRow(ic, label, value, extra){
  return `<div class="row" style="align-items:flex-start">
    <span class="text-secondary mt-0.5">${icon(ic, 'w-[18px] h-[18px]')}</span>
    <div class="flex-1 min-w-0"><p class="sub">${label}</p><p class="font-semibold text-[15px] leading-snug">${value}</p>${extra ? `<p class="sub mt-0.5">${extra}</p>` : ''}</div>
  </div>`;
}
function openMission(id){
  const m = findM(id); if(!m) return;
  evalDraft = 0;
  openSheet(missionBody(m), missionFoot(m));
}
function missionBody(m){
  const h = hoursOf(`${m.horaireDebut}–${m.horaireFin}`);
  return `
  <div class="flex items-start gap-3.5 mb-4">
    ${dateBlock(m.dateDebut, m.statut)}
    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-2 flex-wrap">${pill(m.statut)}${m.statut === 'annulee' && m.annulePar ? `<span class="sub">par ${m.annulePar}</span>` : ''}</div>
      <h2 class="sheet-title mt-1.5">${m.qualification}</h2>
      <p class="text-secondary text-[14px]">${m.etablissement}</p>
    </div>
  </div>
  ${m.statut === 'proposee' ? `<div class="notice st-proposee mb-3">${icon('info', 'w-4 h-4')}<span>Mission positionnée par les équipes Adaptel. Confirmez si vous êtes disponible — votre agence peut aussi vous appeler.</span></div>` : ''}
  <div class="list">
    ${infoRow('calendar', 'Date', cap(fmtLong(m.dateDebut)), relDay(m.dateDebut))}
    ${infoRow('clock', 'Horaires', `${m.horaireDebut} → ${m.horaireFin}`, `${fmtH(h)} de mission`)}
    ${infoRow('mapPin', 'Lieu de mission', m.lieu, `<a class="link" href="${mapsUrl(m)}" target="_blank" rel="noopener">Ouvrir l’itinéraire</a>`)}
    ${infoRow('euro', 'Taux horaire', `<span style="color:#059669">${m.taux.toFixed(2).replace('.', ',')} €/h</span>`)}
    ${infoRow('shirt', 'Tenue', m.tenue || 'Non communiquée')}
  </div>
  <p class="section-title">Consignes</p>
  <div class="card p-4 text-[14.5px] leading-relaxed">${m.consignes || '<span class="text-secondary">Aucune consigne particulière transmise pour cette mission.</span>'}</div>
  <div class="list mt-3">
    <button class="row" onclick="downloadFiche('${m.id}')"><span class="icon-tile sm st-brand">${icon('fileText', 'w-[18px] h-[18px]')}</span><div class="flex-1"><p class="font-semibold text-[15px]">Fiche de liaison</p><p class="sub">Document pré-rempli et validé par le client</p></div><span class="text-secondary">${icon('download', 'w-5 h-5')}</span></button>
  </div>
  ${m.statut === 'terminee' && m.releveValide ? `
  <p class="section-title">Relevé d’heures</p>
  <div class="card p-4 flex items-center justify-between"><div><p class="font-semibold">${m.heuresValidees}</p><p class="sub">${fmtH(hoursOf(m.heuresValidees))} validées par le client</p></div><p class="text-[19px] font-extrabold" style="color:#059669">${euro(m.montant)}</p></div>` : ''}
  ${m.statut === 'terminee' ? evaluationHTML(m) : ''}
  <div class="notice locked mt-4">${icon('lock', 'w-4 h-4')}<span>Motif de la demande : information interne réservée aux équipes Adaptel.</span></div>`;
}
function missionFoot(m){
  if(m.statut === 'proposee') return `
    <button class="btn btn-ghost flex-1" onclick="closeSheet(); setTimeout(()=>actCard('${m.id}','decline'),200)">${icon('x', 'w-[18px] h-[18px]')} Refuser</button>
    <button class="btn btn-primary flex-[1.6]" onclick="closeSheet(); setTimeout(()=>actCard('${m.id}','accept'),200)">${icon('check', 'w-[18px] h-[18px]')} Accepter</button>`;
  if(m.statut === 'validee') return `
    <a class="btn btn-ghost flex-1" href="tel:${AGENCE_TEL}">${icon('phone', 'w-[18px] h-[18px]')} Agence</a>
    <a class="btn btn-primary flex-[1.6]" href="${mapsUrl(m)}" target="_blank" rel="noopener">${icon('navigation', 'w-[18px] h-[18px]')} Itinéraire</a>`;
  return '';
}
const NOTE_LABEL = ['', 'Très insatisfait', 'Insatisfait', 'Correct', 'Satisfait', 'Très satisfait'];
function evaluationHTML(m){
  if(m.evaluation){
    const e = m.evaluation;
    return `<p class="section-title">Votre évaluation</p>
    <div class="card p-4">
      <div class="flex items-center justify-between"><span class="inline-flex gap-0.5">${starsHTML(e.note, 'w-5 h-5')}</span><span class="sub">${NOTE_LABEL[e.note]}</span></div>
      ${e.commentaire ? `<p class="text-[14px] mt-3 p-3 rounded-xl" style="background:var(--surface-muted)">${esc(e.commentaire)}</p>` : ''}
      <p class="sub mt-2">Transmise le ${fmtDM(e.date)}</p>
    </div>`;
  }
  return `<p class="section-title">Comment s’est passée cette mission ?</p>
  <div class="card p-4" id="eval-box">
    <div class="flex items-center justify-between gap-1" id="ev-stars">
      ${[1,2,3,4,5].map(i => `<button class="p-1 press" onclick="setEval(${i})" aria-label="${i} sur 5"></button>`).join('')}
    </div>
    <p class="text-center text-[13px] font-semibold mt-1 text-secondary" id="ev-label">Touchez une étoile</p>
    <textarea id="ev-comment" class="field mt-3" rows="2" maxlength="500" placeholder="Accueil, organisation… (facultatif)"></textarea>
    <button id="ev-submit" class="btn btn-primary w-full mt-3" disabled onclick="submitEval('${m.id}')">Envoyer mon avis</button>
    <p class="sub text-center mt-2">Votre avis est transmis aux équipes Adaptel.</p>
  </div>`;
}
function paintEval(){
  document.querySelectorAll('#ev-stars button').forEach((b, i) => {
    b.innerHTML = `<span style="color:${i < evalDraft ? '#f59e0b' : 'var(--border-strong)'};display:block;transition:transform .2s;transform:scale(${i < evalDraft ? 1.08 : 1})">${icon('star', 'w-9 h-9', i < evalDraft)}</span>`;
  });
  const l = $('#ev-label'); if(l) l.textContent = evalDraft ? NOTE_LABEL[evalDraft] : 'Touchez une étoile';
  const s = $('#ev-submit'); if(s) s.disabled = !evalDraft;
}
function setEval(n){ evalDraft = n; tap(); paintEval(); }
function submitEval(id){
  const m = findM(id); if(!m || !evalDraft) return;
  m.evaluation = { note:evalDraft, commentaire:($('#ev-comment').value || '').trim(), date:TODAY };
  setSheet(missionBody(m));
  render();
  toast('Merci ! Votre avis a été transmis.', { type:'success' });
}
function downloadFiche(id){
  const m = findM(id); if(!m) return;
  const txt = [
    `FICHE DE LIAISON – ${m.qualification}`, '',
    `Établissement : ${m.etablissement}`, `Lieu de mission : ${m.lieu}`,
    `Date : ${cap(fmtLong(m.dateDebut))}`, `Horaires : ${m.horaireDebut} → ${m.horaireFin}`,
    `Tenue : ${m.tenue || 'Non communiquée'}`, `Consignes : ${m.consignes || 'Aucune consigne particulière'}`, '',
    'Document pré-rempli par Adaptel et validé par le client (maquette).'
  ].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([txt], { type:'text/plain;charset=utf-8' }));
  a.download = `fiche-liaison-${m.dateDebut}.txt`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('Fiche de liaison téléchargée', { type:'success' });
}

/* =========================================================
   ÉCRAN — Planning (agenda + historique)
   ========================================================= */
function screenPlanning(){
  return `
  <header class="hdr"><h1>Planning</h1>
    <button class="icon-btn filled" onclick="push('notifs')" aria-label="Notifications">${icon('bell', 'w-5 h-5')}</button></header>
  <div class="px-4 pb-3 shrink-0">
    <div class="seg">
      <button class="${S.planMode === 'agenda' ? 'on' : ''}" onclick="S.planMode='agenda'; render()">${icon('calendar', 'w-4 h-4')} Agenda</button>
      <button class="${S.planMode === 'historique' ? 'on' : ''}" onclick="S.planMode='historique'; render()">${icon('briefcase', 'w-4 h-4')} Mes missions</button>
    </div>
  </div>
  <div class="scroll">${S.planMode === 'agenda' ? agendaHTML() : historiqueHTML()}</div>`;
}
function agendaHTML(){
  const { y, m } = S.cal;
  const first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate();
  let cells = '';
  for(let i = 0; i < off; i++) cells += '<span></span>';
  for(let d = 1; d <= dim; d++){
    const iso = `${y}-${pad(m + 1)}-${pad(d)}`;
    const ms = MISSIONS.filter(x => x.dateDebut === iso);
    cells += `<button class="cal-day ${iso < TODAY ? 'past' : ''} ${iso === TODAY ? 'today' : ''} ${iso === S.selDay ? 'sel' : ''}" onclick="selDay('${iso}')">
      <span>${d}</span><span class="dots">${ms.slice(0, 3).map(x => `<i class="dot-${x.statut}"></i>`).join('')}</span></button>`;
  }
  const upcoming = MISSIONS.filter(x => (x.statut === 'validee' || x.statut === 'proposee') && x.dateDebut >= TODAY).sort(byDate);
  const sel = S.selDay, selMs = MISSIONS.filter(x => x.dateDebut === sel), st = dayStatus(sel);
  return `
  <div class="card p-3" data-hswipe="calShift">
    <div class="flex items-center justify-between mb-2 px-1">
      <button class="icon-btn sm" onclick="calShift(-1)" aria-label="Mois précédent">${icon('chevronLeft', 'w-5 h-5')}</button>
      <button class="text-[16px] font-bold" onclick="S.cal={y:2026,m:8}; S.selDay=TODAY; render()">${cap(MONTHS[m])} ${y}</button>
      <button class="icon-btn sm" onclick="calShift(1)" aria-label="Mois suivant">${icon('chevronRight', 'w-5 h-5')}</button>
    </div>
    <div class="cal-head">${['L','M','M','J','V','S','D'].map(x => `<span>${x}</span>`).join('')}</div>
    <div class="cal-grid">${cells}</div>
    <div class="flex items-center justify-center gap-3.5 mt-3 text-[11.5px] text-secondary">
      ${['proposee','validee','terminee','annulee'].map(s => `<span class="inline-flex items-center gap-1.5"><i class="w-2 h-2 rounded-full dot-${s}"></i>${STATUT_LABEL[s]}</span>`).join('')}
    </div>
  </div>

  <div class="flex items-baseline justify-between mt-5 mb-2.5 px-1">
    <p class="text-[17px] font-bold">${cap(fmtLong(sel))}</p><p class="text-[13px] text-secondary">${relDay(sel)}</p>
  </div>
  ${selMs.length ? `<div class="flex flex-col gap-2">${selMs.map(missionRow).join('')}</div>` : `
  <div class="card p-4 flex items-center gap-3">
    <span class="kdot k-${st.kind}"></span>
    <div class="flex-1"><p class="font-semibold text-[14.5px]">Aucune mission</p><p class="sub">${dispoLine(st)}</p></div>
    ${sel >= TODAY && st.kind !== 'auto' ? `<button class="btn btn-ghost btn-sm" onclick="openDay('${sel}')">Modifier</button>` : ''}
  </div>`}

  <div class="section-title"><span>À venir</span><span class="text-[12px] normal-case tracking-normal font-semibold">${upcoming.length} mission${upcoming.length > 1 ? 's' : ''}</span></div>
  <div class="flex flex-col gap-2">${upcoming.map(missionRow).join('') || '<p class="sub px-1">Aucune mission à venir.</p>'}</div>`;
}
function selDay(iso){ S.selDay = iso; tap(); render(); }
function calShift(dir){
  let { y, m } = S.cal; m += dir; if(m < 0){ m = 11; y--; } if(m > 11){ m = 0; y++; }
  S.cal = { y, m };
  const todayIn = TODAY.startsWith(`${y}-${pad(m + 1)}`);
  S.selDay = todayIn ? TODAY : `${y}-${pad(m + 1)}-01`;
  render();
}

const HIST_FILTERS = [
  { k:'toutes', l:'Toutes', f:() => true },
  { k:'proposee', l:'Proposées', f:m => m.statut === 'proposee' },
  { k:'validee', l:'Confirmées', f:m => m.statut === 'validee' },
  { k:'terminee', l:'Terminées', f:m => m.statut === 'terminee' },
  { k:'anoter', l:'À noter', f:m => m.statut === 'terminee' && !m.evaluation },
  { k:'annulee', l:'Annulées', f:m => m.statut === 'annulee' }
];
function historiqueHTML(){
  return `
  <div class="search mb-3">${icon('search', 'w-[18px] h-[18px]')}<input class="field" type="search" placeholder="Qualification, établissement…" value="${esc(S.q)}" oninput="S.q=this.value; $('#hist-list').innerHTML=histListHTML()"></div>
  <div class="chips mb-1">${HIST_FILTERS.map(f => {
    const n = MISSIONS.filter(f.f).length;
    return `<button class="chip ${S.histFilter === f.k ? 'on' : ''}" onclick="S.histFilter='${f.k}'; render()">${f.l}<span class="c">${n}</span></button>`;
  }).join('')}</div>
  <div id="hist-list">${histListHTML()}</div>`;
}
function histListHTML(){
  const f = HIST_FILTERS.find(x => x.k === S.histFilter).f;
  const q = S.q.trim().toLowerCase();
  const list = MISSIONS.filter(f).filter(m => !q || m.qualification.toLowerCase().includes(q) || m.etablissement.toLowerCase().includes(q))
    .sort((a, b) => b.dateDebut.localeCompare(a.dateDebut));
  if(!list.length) return `<div class="card empty mt-3"><div class="ei">${icon('search', 'w-6 h-6')}</div><p class="font-bold">Aucune mission</p><p class="sub mt-1">Aucune mission ne correspond à ces critères.</p></div>`;
  const groups = {};
  list.forEach(m => { const k = m.dateDebut.slice(0, 7); (groups[k] = groups[k] || []).push(m); });
  return Object.keys(groups).sort().reverse().map(k => {
    const [y, mo] = k.split('-').map(Number);
    return `<p class="section-title">${MONTHS[mo - 1]} ${y}</p><div class="flex flex-col gap-2">${groups[k].map(missionRow).join('')}</div>`;
  }).join('');
}

/* =========================================================
   ÉCRAN — Disponibilités
   ========================================================= */
const hrs = e => (e && e.heureDebut && e.heureFin) ? `${e.heureDebut} – ${e.heureFin}` : '';
function dayStatus(iso){
  const a = AUTO_INDISPO.find(x => x.date === iso);
  if(a) return { kind:'auto', label:a.label };
  const ex = [...DISPO_ENTRIES].reverse().find(e => e.recurrence === 'aucune' && e.date === iso);
  if(ex) return { kind:ex.type, hours:hrs(ex), motif:ex.motif, entry:ex, recurring:false };
  const dow = DOW[D(iso).getDay()];
  const r = [...DISPO_ENTRIES].reverse().find(e => e.recurrence === 'hebdomadaire' && e.jours && e.jours.includes(dow));
  if(r) return { kind:r.type, hours:hrs(r), motif:r.motif, entry:r, recurring:true };
  return { kind:'vide' };
}
function dispoLine(st){
  return {
    dispo:`Disponible${st.hours ? ' · ' + st.hours : ''}`,
    indispo:`Indisponible${st.motif ? ' · ' + st.motif : ''}`,
    auto:`Repos automatique — ${st.label || ''}`,
    vide:'Disponibilité non renseignée'
  }[st.kind];
}
function screenDispos(){
  const ws = S.dispoWeek, days = [...Array(7)].map((_, i) => addDays(ws, i));
  const vides = days.filter(d => d >= TODAY && dayStatus(d).kind === 'vide').length;
  const validated = S.dispoValidated[ws];
  const next14 = [...Array(14)].map((_, i) => addDays(TODAY, i));
  const filled = next14.filter(d => dayStatus(d).kind !== 'vide').length;
  const rules = DISPO_ENTRIES.filter(e => e.recurrence === 'hebdomadaire');
  const exacts = DISPO_ENTRIES.filter(e => e.recurrence === 'aucune' && e.date >= TODAY).sort((a, b) => a.date.localeCompare(b.date));
  const canPrev = ws > mondayOf(TODAY);
  const fullyPast = addDays(ws, 6) < TODAY;
  const focus = dispoLocked() && ws === dispoWeekDue();   // semaine bloquante affichée : on met en avant ce qui manque
  const syncAndProgress = `
    <div class="flex items-center gap-2.5 px-1 ${focus ? 'mt-4' : '-mt-1'} mb-3 text-[12.5px] text-secondary"><span class="live"></span><span><b class="text-[var(--text-primary)]">Synchronisé avec Opérations</b> · visible en temps réel par les équipes planning</span></div>
    <div class="card p-4">
      <div class="flex items-center justify-between"><p class="font-semibold text-[14px]">14 prochains jours</p><p class="text-[14px] font-bold" style="color:${filled < 14 ? 'var(--warn-fg)' : 'var(--ok-fg)'}">${filled}/14 renseignés</p></div>
      <div class="progress mt-2.5"><i style="width:${filled / 14 * 100}%;background:${filled < 14 ? 'var(--warn)' : 'var(--ok)'}"></i></div>
      <p class="sub mt-2">Adaptel demande un renseignement fiable sur au moins les 14 prochains jours.</p>
    </div>`;

  return `
  <header class="hdr"><h1>Disponibilités</h1>
    <button class="icon-btn filled" onclick="openRule()" aria-label="Ajouter une règle">${icon('plus', 'w-5 h-5')}</button></header>
  <div class="scroll">
    ${focus ? `
    <div class="lock-focus mb-3">
      <div class="flex items-center gap-3">
        <div class="icon-tile" style="background:var(--warn);color:#fff">${icon('lock', 'w-[20px] h-[20px]')}</div>
        <div class="flex-1 min-w-0">
          <p class="font-extrabold text-[17px] leading-tight">${vides ? `${vides} jour${vides > 1 ? 's' : ''} à renseigner` : 'Il ne reste qu’à valider'}</p>
          <p class="text-[13px] mt-0.5 opacity-90">pour débloquer l’application</p>
        </div>
      </div>
      <ol class="lock-steps">
        <li class="${vides ? '' : 'done'}"><span>${vides ? '1' : icon('check', 'w-3.5 h-3.5')}</span><div>Touchez chaque jour <b>en orange</b> : disponible ou indisponible</div></li>
        <li><span>2</span><div>Validez la semaine du ${fmtDM(ws)} au ${fmtDM(addDays(ws, 6))}</div></li>
      </ol>
    </div>` : dispoLocked() ? `
    <div class="notice st-proposee mb-3">${icon('lock', 'w-4 h-4')}<span><b>Application verrouillée</b> jusqu’à la validation de la semaine du ${fmtDM(dispoWeekDue())} au ${fmtDM(addDays(dispoWeekDue(), 6))}. <button class="link font-semibold" onclick="goDispoWeek('${dispoWeekDue()}')">Y aller</button></span></div>` : ''}
    ${focus ? '' : syncAndProgress}
    <div class="card ${focus ? 'week-focus' : 'mt-3'} overflow-hidden" data-hswipe="weekShift">
      <div class="flex items-center justify-between p-2 pb-1">
        <button class="icon-btn sm" ${canPrev ? '' : 'disabled style="opacity:.3"'} onclick="weekShift(-1)" aria-label="Semaine précédente">${icon('chevronLeft', 'w-5 h-5')}</button>
        <div class="text-center"><p class="text-[16px] font-bold">${fmtDM(ws)} – ${fmtDM(addDays(ws, 6))}</p><p class="sub">${ws === mondayOf(TODAY) ? 'Cette semaine' : ws === mondayOf(addDays(TODAY, 7)) ? 'Semaine prochaine' : `Dans ${Math.round(daysBetween(mondayOf(TODAY), ws) / 7)} semaines`}</p></div>
        <button class="icon-btn sm" onclick="weekShift(1)" aria-label="Semaine suivante">${icon('chevronRight', 'w-5 h-5')}</button>
      </div>
      <div class="mt-1">${days.map(d => dayRowHTML(d, focus)).join('')}</div>
      <div class="p-3 pt-2">
        ${fullyPast ? '' : validated
          ? `<div class="notice st-validee justify-center font-semibold">${icon('checkBig', 'w-[18px] h-[18px]')} Semaine validée</div>`
          : `<button class="btn btn-primary w-full ${focus && !vides ? 'btn-pulse' : ''}" onclick="validateWeek('${ws}')">${icon(focus ? 'lock' : 'check', 'w-[18px] h-[18px]')} ${focus ? 'Valider et débloquer l’app' : 'Valider la semaine'}</button>
             <p class="sub text-center mt-2">${vides ? `${vides} jour${vides > 1 ? 's' : ''} non renseigné${vides > 1 ? 's' : ''} → passera${vides > 1 ? 'ont' : ''} en indisponible` : 'Tous les jours sont renseignés'}</p>`}
      </div>
    </div>
    ${focus ? syncAndProgress : ''}

    <div class="section-title"><span>Règles chaque semaine</span><button class="link" onclick="openRule()">+ Ajouter</button></div>
    <div class="list">
      ${rules.length ? rules.map(e => `
        <div class="row k-${e.type}"><span class="kdot"></span>
          <div class="flex-1 min-w-0"><p class="font-semibold text-[14.5px]">${daysLabel(e.jours)}</p><p class="sub">${e.type === 'dispo' ? 'Disponible' + (hrs(e) ? ' · ' + hrs(e) : '') : 'Indisponible · ' + esc(e.motif || '')}</p></div>
          <button class="icon-btn sm" onclick="removeEntry('${e.id}')" aria-label="Supprimer">${icon('trash', 'w-[18px] h-[18px]')}</button></div>`).join('')
      : `<button class="row" onclick="openRule()"><span class="icon-tile sm st-brand">${icon('repeat', 'w-4 h-4')}</span><div class="flex-1"><p class="font-semibold">Créer une règle récurrente</p><p class="sub">Ex. disponible du lundi au vendredi</p></div></button>`}
    </div>

    ${exacts.length ? `
    <div class="section-title"><span>Jours modifiés</span></div>
    <div class="list">${exacts.map(e => `
      <div class="row k-${e.type}"><span class="kdot"></span>
        <div class="flex-1 min-w-0"><p class="font-semibold text-[14.5px]">${cap(fmtLong(e.date))}</p><p class="sub truncate">${e.type === 'dispo' ? 'Disponible · ' + hrs(e) : 'Indisponible · ' + esc(e.motif || '')}</p></div>
        <button class="icon-btn sm" onclick="removeEntry('${e.id}')" aria-label="Supprimer">${icon('trash', 'w-[18px] h-[18px]')}</button></div>`).join('')}
    </div>` : ''}

    <div class="section-title"><span>Repos automatiques</span>${icon('lock', 'w-4 h-4')}</div>
    <div class="list">${AUTO_INDISPO.filter(a => a.date >= TODAY).map(a => `
      <div class="row k-auto"><span class="kdot"></span><div class="flex-1"><p class="font-semibold text-[14.5px]">${cap(fmtLong(a.date))}</p><p class="sub">${a.label}</p></div></div>`).join('')}
    </div>
    <p class="sub px-1 mt-2">Appliqués automatiquement (repos au 7ᵉ jour consécutif, 11 h minimum entre deux missions). Non modifiables : seules les équipes Adaptel peuvent les lever.</p>
  </div>`;
}
function dayRowHTML(iso, focus){
  const st = dayStatus(iso), d = D(iso), past = iso < TODAY;
  const todo = focus && !past && st.kind === 'vide';
  const ms = MISSIONS.filter(m => m.dateDebut === iso && (m.statut === 'validee' || m.statut === 'proposee'));
  const title = { dispo:'Disponible', indispo:'Indisponible', auto:'Repos automatique', vide:'Non renseigné' }[st.kind];
  const sub = st.kind === 'dispo' ? (st.hours || 'Toute la journée') + (st.recurring ? ' · chaque semaine' : '')
    : st.kind === 'indispo' ? esc(st.motif || '') + (st.recurring ? ' · chaque semaine' : '')
    : st.kind === 'auto' ? st.label
    : '<span style="color:var(--warn-fg)">Touchez pour renseigner</span>';
  return `<button class="day-row k-${st.kind} ${past ? 'past' : ''} ${todo ? 'todo' : ''} ${focus && !todo ? 'done' : ''}" onclick="openDay('${iso}')">
    <div class="day-num ${iso === TODAY ? 'today' : ''}"><span>${DOW[d.getDay()]}</span><b>${d.getDate()}</b></div>
    <div class="flex-1 min-w-0">
      <p class="font-semibold text-[15px]">${todo ? 'À renseigner <span class="req">Obligatoire</span>' : title}</p>
      <p class="sub truncate">${sub}</p>
      ${ms.map(m => `<span class="mini-tag st-${m.statut}">${icon('briefcase', 'w-3 h-3')} ${m.statut === 'proposee' ? 'Proposée' : 'Mission'} ${m.horaireDebut}–${m.horaireFin}</span>`).join(' ')}
    </div>
    ${todo ? `<span class="todo-go">${icon('plus', 'w-4 h-4')}</span>` : `<span class="text-secondary">${st.kind === 'auto' ? icon('lock', 'w-4 h-4') : icon('chevronRight', 'w-4 h-4')}</span>`}
  </button>`;
}
function daysLabel(j){
  if(!j || !j.length) return '—';
  const idx = j.map(x => WEEK.indexOf(x)).sort((a, b) => a - b);
  const consecutive = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  const full = i => DOW_LONG[(i + 1) % 7];
  if(idx.length === 7) return 'Tous les jours';
  if(consecutive && idx.length > 2) return `Du ${full(idx[0])} au ${full(idx[idx.length - 1])}`;
  return idx.map(i => cap(full(i))).join(', ');
}
function weekShift(dir){
  const n = addDays(S.dispoWeek, dir * 7);
  if(n < mondayOf(TODAY)) return;
  S.dispoWeek = n; tap(); render();
}
function validateWeek(ws){
  const wasLocked = dispoLocked();
  const snap = JSON.stringify(DISPO_ENTRIES);
  const vides = [...Array(7)].map((_, i) => addDays(ws, i)).filter(d => d >= TODAY && dayStatus(d).kind === 'vide');
  vides.forEach(iso => DISPO_ENTRIES.push({ id:uid(), type:'indispo', recurrence:'aucune', date:iso, motif:'Non renseigné — indisponible à la validation de la semaine' }));
  S.dispoValidated[ws] = true;
  tap(); render();
  toast((vides.length ? `Semaine validée · ${vides.length} jour${vides.length > 1 ? 's' : ''} passé${vides.length > 1 ? 's' : ''} en indisponible` : 'Semaine validée') + (wasLocked && !dispoLocked() ? ' · application déverrouillée' : ''), {
    type:'success', undo:() => { DISPO_ENTRIES = JSON.parse(snap); delete S.dispoValidated[ws]; render(); }
  });
}
function removeEntry(id){
  const snap = JSON.stringify(DISPO_ENTRIES);
  DISPO_ENTRIES = DISPO_ENTRIES.filter(e => e.id !== id);
  render();
  toast('Supprimé de vos disponibilités', { undo:() => { DISPO_ENTRIES = JSON.parse(snap); render(); } });
}

/* ---------- Feuille « jour » et « règle » ---------- */
const PRESETS = [
  { k:'journee', l:'Journée', s:'08:00', e:'20:00' },
  { k:'matin', l:'Matin', s:'06:00', e:'14:00' },
  { k:'aprem', l:'Après-midi', s:'12:00', e:'19:00' },
  { k:'soir', l:'Soirée', s:'16:00', e:'23:30' }
];
const MOTIFS = ['Rendez-vous médical', 'Congés', 'Formation', 'Raison personnelle'];
let DD = null; // brouillon jour
let RD = null; // brouillon règle
const matchPreset = (s, e) => (PRESETS.find(p => p.s === s && p.e === e) || {}).k || null;

function slotPicker(dn){
  const d = dn === 'DD' ? DD : RD;
  if(d.type === 'dispo') return `
    <p class="label mt-5">Créneau</p>
    <div class="chips wrap">${PRESETS.map(p => `<button class="chip ${d.preset === p.k ? 'on' : ''}" data-preset="${p.k}" onclick="${dn}.preset='${p.k}'; ${dn}.start='${p.s}'; ${dn}.end='${p.e}'; refresh${dn}()">${p.l}<span class="c">${p.s.replace(':00', 'h')}–${p.e.replace(':00', 'h').replace(':30', 'h30')}</span></button>`).join('')}</div>
    <div class="grid grid-cols-2 gap-3 mt-3">
      <div><label class="label">De</label><input type="time" class="field" value="${d.start}" onchange="${dn}.start=this.value; ${dn}.preset=matchPreset(${dn}.start, ${dn}.end); paintPresets(${dn})"></div>
      <div><label class="label">À</label><input type="time" class="field" value="${d.end}" onchange="${dn}.end=this.value; ${dn}.preset=matchPreset(${dn}.start, ${dn}.end); paintPresets(${dn})"></div>
    </div>`;
  return `
    <p class="label mt-5">Motif <span class="font-normal">· obligatoire, visible uniquement par Adaptel</span></p>
    <div class="chips wrap">${MOTIFS.map(mo => `<button class="chip ${d.motif === mo ? 'on' : ''}" onclick="${dn}.motif='${mo.replace(/'/g, "\\'")}'; refresh${dn}()">${mo}</button>`).join('')}</div>
    <textarea id="${dn}-motif" class="field mt-3" rows="2" placeholder="Ou précisez un autre motif…" oninput="${dn}.motif=this.value">${esc(d.motif)}</textarea>`;
}
function paintPresets(d){ document.querySelectorAll('[data-preset]').forEach(b => b.classList.toggle('on', b.dataset.preset === d.preset)); }

function openDay(iso){
  if(iso < TODAY) return;
  const st = dayStatus(iso);
  if(st.kind === 'auto'){
    openSheet(`<h2 class="sheet-title">${cap(fmtLong(iso))}</h2>
      <div class="notice locked mt-4">${icon('lock', 'w-4 h-4')}<span><b>Repos automatique</b> — ${st.label}. Ce jour n’est pas modifiable ; pour toute exception, contactez votre agence.</span></div>`,
      `<a class="btn btn-ghost flex-1" href="tel:${AGENCE_TEL}">${icon('phone', 'w-[18px] h-[18px]')} Appeler mon agence</a>`);
    return;
  }
  const e = st.entry || {};
  DD = { iso, type: st.kind === 'indispo' ? 'indispo' : 'dispo', start:e.heureDebut || '09:00', end:e.heureFin || '17:00', motif: st.kind === 'indispo' ? (st.motif || '') : '', repeat:false };
  DD.preset = matchPreset(DD.start, DD.end);
  openSheet(dayBody(), dayFoot());
}
function dayBody(){
  const st = dayStatus(DD.iso);
  const ms = MISSIONS.filter(m => m.dateDebut === DD.iso && m.statut === 'validee');
  return `
  <h2 class="sheet-title">${cap(fmtLong(DD.iso))}</h2>
  <p class="sub mt-1">Actuellement : ${dispoLine(st)}${st.recurring ? ' (chaque semaine)' : ''}</p>
  ${ms.length && DD.type === 'indispo' ? `<div class="notice st-bad mt-3">${icon('alertTriangle', 'w-4 h-4')}<span>Vous avez une mission confirmée ce jour (${ms[0].qualification}, ${ms[0].horaireDebut}–${ms[0].horaireFin}). Pour l’annuler, appelez votre agence.</span></div>` : ''}
  <div class="seg lg mt-4">
    <button class="${DD.type === 'dispo' ? 'on on-ok' : ''}" onclick="DD.type='dispo'; tap(); refreshDD()">${icon('check', 'w-[18px] h-[18px]')} Disponible</button>
    <button class="${DD.type === 'indispo' ? 'on on-bad' : ''}" onclick="DD.type='indispo'; tap(); refreshDD()">${icon('x', 'w-[18px] h-[18px]')} Indisponible</button>
  </div>
  ${slotPicker('DD')}
  <div class="card flex items-center gap-3 p-4 mt-5">
    <span class="text-secondary">${icon('repeat', 'w-5 h-5')}</span>
    <div class="flex-1"><p class="font-semibold text-[15px]">Répéter chaque ${DOW_LONG[D(DD.iso).getDay()]}</p><p class="sub">Appliqué toutes les semaines</p></div>
    <button class="switch ${DD.repeat ? 'on' : ''}" onclick="DD.repeat=!DD.repeat; this.classList.toggle('on'); tap()" aria-label="Répéter"></button>
  </div>
  ${st.recurring && st.kind !== DD.type ? `<div class="notice st-info mt-3">${icon('info', 'w-4 h-4')}<span>Ce choix remplacera votre règle hebdomadaire pour ce jour uniquement.</span></div>` : ''}`;
}
function dayFoot(){
  const st = dayStatus(DD.iso);
  return `${st.entry && !st.recurring ? `<button class="btn btn-ghost" onclick="clearDay()">${icon('trash', 'w-[18px] h-[18px]')}</button>` : ''}
    <button class="btn btn-primary flex-1" onclick="saveDay()">Enregistrer</button>`;
}
function refreshDD(){ setSheet(dayBody(), dayFoot()); }
function checkDraft(d, motifId){
  if(d.type === 'indispo' && !(d.motif || '').trim()){
    const t = document.getElementById(motifId); if(t){ t.classList.add('shake'); t.focus(); setTimeout(() => t.classList.remove('shake'), 450); }
    toast('Indiquez un motif pour votre indisponibilité'); return false;
  }
  if(d.type === 'dispo' && d.end <= d.start){ toast('L’heure de fin doit être après l’heure de début'); return false; }
  return true;
}
function saveDay(){
  if(!checkDraft(DD, 'DD-motif')) return;
  const snap = JSON.stringify(DISPO_ENTRIES);
  const base = DD.type === 'dispo' ? { type:'dispo', heureDebut:DD.start, heureFin:DD.end } : { type:'indispo', motif:DD.motif.trim() };
  DISPO_ENTRIES = DISPO_ENTRIES.filter(e => !(e.recurrence === 'aucune' && e.date === DD.iso));
  if(DD.repeat) DISPO_ENTRIES.push({ id:uid(), recurrence:'hebdomadaire', jours:[DOW[D(DD.iso).getDay()]], ...base });
  else DISPO_ENTRIES.push({ id:uid(), recurrence:'aucune', date:DD.iso, ...base });
  const msg = `${cap(fmtShort(DD.iso))} · ${DD.type === 'dispo' ? `disponible ${DD.start}–${DD.end}` : 'indisponible'}${DD.repeat ? ' chaque semaine' : ''}`;
  closeSheet(); tap(); render();
  toast(msg, { type:'success', undo:() => { DISPO_ENTRIES = JSON.parse(snap); render(); } });
}
function clearDay(){
  const snap = JSON.stringify(DISPO_ENTRIES);
  DISPO_ENTRIES = DISPO_ENTRIES.filter(e => !(e.recurrence === 'aucune' && e.date === DD.iso));
  closeSheet(); render();
  toast('Jour réinitialisé', { undo:() => { DISPO_ENTRIES = JSON.parse(snap); render(); } });
}

function openRule(){
  RD = { type:'dispo', jours:['Lun','Mar','Mer','Jeu','Ven'], start:'09:00', end:'17:00', motif:'', preset:null };
  openSheet(ruleBody(), `<button class="btn btn-primary flex-1" onclick="saveRule()">Ajouter la règle</button>`);
}
function ruleBody(){
  return `
  <h2 class="sheet-title">Règle récurrente</h2>
  <p class="sub mt-1">S’applique chaque semaine. Vous pourrez toujours ajuster un jour précis.</p>
  <div class="seg lg mt-4">
    <button class="${RD.type === 'dispo' ? 'on on-ok' : ''}" onclick="RD.type='dispo'; refreshRD()">${icon('check', 'w-[18px] h-[18px]')} Disponible</button>
    <button class="${RD.type === 'indispo' ? 'on on-bad' : ''}" onclick="RD.type='indispo'; refreshRD()">${icon('x', 'w-[18px] h-[18px]')} Indisponible</button>
  </div>
  <p class="label mt-5">Jours</p>
  <div class="flex justify-between">${WEEK.map(j => `<button class="chip day-chip ${RD.jours.includes(j) ? 'on' : ''}" onclick="toggleRuleDay('${j}')">${j.slice(0, 2)}</button>`).join('')}</div>
  ${slotPicker('RD')}`;
}
function refreshRD(){ setSheet(ruleBody()); }
function toggleRuleDay(j){ RD.jours = RD.jours.includes(j) ? RD.jours.filter(x => x !== j) : [...RD.jours, j]; tap(); refreshRD(); }
function saveRule(){
  if(!RD.jours.length){ toast('Choisissez au moins un jour'); return; }
  if(!checkDraft(RD, 'RD-motif')) return;
  const snap = JSON.stringify(DISPO_ENTRIES);
  DISPO_ENTRIES.push({ id:uid(), recurrence:'hebdomadaire', jours:WEEK.filter(j => RD.jours.includes(j)),
    ...(RD.type === 'dispo' ? { type:'dispo', heureDebut:RD.start, heureFin:RD.end } : { type:'indispo', motif:RD.motif.trim() }) });
  closeSheet(); tap(); render();
  toast('Règle ajoutée', { type:'success', undo:() => { DISPO_ENTRIES = JSON.parse(snap); render(); } });
}

/* =========================================================
   ÉCRAN — Revenus prévisionnels
   ========================================================= */
function revenusOf(key){
  const rows = MISSIONS.filter(m => m.statut === 'terminee' && m.releveValide && m.dateDebut.startsWith(key)).sort((a, b) => b.dateDebut.localeCompare(a.dateDebut));
  return { rows, total:rows.reduce((s, m) => s + m.montant, 0), hours:rows.reduce((s, m) => s + hoursOf(m.heuresValidees), 0) };
}
function revShift(dir){ let { y, m } = S.rev; m += dir; if(m < 0){ m = 11; y--; } if(m > 11){ m = 0; y++; } S.rev = { y, m }; tap(); render(); }
function screenRevenus(){
  const { y, m } = S.rev;
  const r = revenusOf(`${y}-${pad(m + 1)}`);
  const upcoming = MISSIONS.filter(x => (x.statut === 'proposee' || x.statut === 'validee') && x.dateDebut >= TODAY).sort(byDate);
  return `
  <header class="hdr"><h1>Revenus</h1></header>
  <div class="scroll">
    <div class="hero" data-hswipe="revShift">
      <div class="flex items-center justify-between relative z-[1]">
        <button class="icon-btn sm" style="color:#fff" onclick="revShift(-1)" aria-label="Mois précédent">${icon('chevronLeft', 'w-5 h-5')}</button>
        <p class="font-bold text-[15px]">${cap(MONTHS[m])} ${y}</p>
        <button class="icon-btn sm" style="color:#fff" onclick="revShift(1)" aria-label="Mois suivant">${icon('chevronRight', 'w-5 h-5')}</button>
      </div>
      <div class="text-center py-3 relative z-[1]">
        <p class="text-[13px] opacity-85">En attente de paiement</p>
        <p class="text-[40px] font-extrabold tracking-tight leading-tight">${euro(r.total)}</p>
        <p class="text-[13px] opacity-85">${r.rows.length} mission${r.rows.length > 1 ? 's' : ''} · ${fmtH(r.hours)} validées</p>
      </div>
      <p class="text-[11.5px] opacity-75 flex items-center justify-center gap-1.5 relative z-[1]">${icon('lock', 'w-3 h-3')} Visible par vous uniquement</p>
    </div>

    <div class="notice st-info mt-3 font-semibold text-[14px]">${icon('info', 'w-[18px] h-[18px]')}<span>Un montant apparaît uniquement quand le client a validé vos heures.</span></div>

    <div class="section-title"><span>Détail par mission</span></div>
    ${r.rows.length ? `<div class="list">${r.rows.map(x => `
      <button class="row" onclick="openMission('${x.id}')">
        ${dateBlock(x.dateDebut, 'terminee', true)}
        <div class="flex-1 min-w-0"><p class="font-semibold text-[14.5px] truncate">${x.qualification}</p><p class="sub truncate">${x.etablissement}</p><p class="sub">${x.heuresValidees} · ${x.taux.toFixed(2).replace('.', ',')} €/h</p></div>
        <p class="font-extrabold text-[15.5px] shrink-0" style="color:#059669">${euro(x.montant)}</p>
      </button>`).join('')}</div>`
    : `<div class="card empty"><div class="ei">${icon('wallet', 'w-6 h-6')}</div><p class="font-bold">Aucun relevé validé</p><p class="sub mt-1">Aucun relevé d’heures validé par le client sur cette période.</p></div>`}

    <button class="card press w-full p-4 mt-3 flex items-center gap-3 text-left" onclick="openRequest('Acompte')">
      <span class="icon-tile sm st-bad">${icon('banknote', 'w-[18px] h-[18px]')}</span>
      <div class="flex-1"><p class="font-semibold text-[15px]">Besoin d’une avance ?</p><p class="sub">Demander un acompte sur vos relevés validés</p></div>
      <span class="text-secondary">${icon('chevronRight', 'w-5 h-5')}</span>
    </button>

    <div class="section-title"><span>À venir ou en cours</span></div>
    <div class="list">${upcoming.map(x => `
      <button class="row" onclick="openMission('${x.id}')">
        ${dateBlock(x.dateDebut, x.statut, true)}
        <div class="flex-1 min-w-0"><p class="font-semibold text-[14.5px] truncate">${x.qualification}</p><p class="sub truncate">${x.etablissement}</p></div>
        <span class="pill locked" style="border-style:dashed">${icon('lock', 'w-3 h-3')} En attente</span>
      </button>`).join('') || '<p class="sub p-4">Aucune mission à venir.</p>'}</div>
  </div>`;
}

/* =========================================================
   ÉCRAN — Espace administratif
   ========================================================= */
const STATUT_DEMANDE = { en_cours:{ l:'En cours', c:'st-proposee' }, traite:{ l:'Traité', c:'st-validee' } };
function screenAdmin(){
  return `
  <header class="hdr"><h1>Administratif</h1></header>
  <div class="scroll">
    <p class="section-title mt-0"><span>Faire une demande</span></p>
    <div class="grid grid-cols-2 gap-3">
      ${DEMARCHES.map(d => `<button class="card press p-4 text-left flex flex-col" onclick="openRequest('${d.type}')">
        <span class="icon-tile ${d.tone}">${icon(d.icon, 'w-[22px] h-[22px]')}</span>
        <p class="font-bold text-[14.5px] mt-3 leading-snug">${d.type}</p>
        <p class="sub mt-0.5">${d.desc}</p>
      </button>`).join('')}
    </div>

    ${contratsCard('mt-3')}
    <button class="card press w-full p-4 mt-3 flex items-center gap-3 text-left" onclick="openCoffreo()">
      <span class="icon-tile st-brand">${icon('folder', 'w-[22px] h-[22px]')}</span>
      <div class="flex-1"><p class="font-bold text-[15px]">Coffreo</p><p class="sub">Contrats, bulletins de paie et documents à signer électroniquement</p></div>
      <span class="text-secondary">${icon('externalLink', 'w-5 h-5')}</span>
    </button>

    <div class="section-title"><span>Suivi de mes demandes</span></div>
    <div class="list">${DEMANDES.slice().sort((a, b) => b.date.localeCompare(a.date)).map(d => `
      <div class="row"><span class="text-secondary">${icon('fileText', 'w-5 h-5')}</span>
        <div class="flex-1"><p class="font-semibold text-[14.5px]">${d.type}</p><p class="sub">Demandée le ${fmtDM(d.date)}</p></div>
        <span class="pill ${STATUT_DEMANDE[d.statut].c}">${STATUT_DEMANDE[d.statut].l}</span></div>`).join('')}
    </div>

    <div class="card p-4 mt-6 flex items-center gap-3">
      <span class="icon-tile sm st-info">${icon('phone', 'w-[18px] h-[18px]')}</span>
      <div class="flex-1"><p class="font-semibold text-[14.5px]">Une question ?</p><p class="sub">Pas de chat : contactez votre agence ou les équipes planning.</p></div>
      <a class="btn btn-primary btn-sm" href="tel:${AGENCE_TEL}">Appeler</a>
    </div>
  </div>`;
}
let reqType = '';
function openRequest(type){
  reqType = type;
  const d = DEMARCHES.find(x => x.type === type);
  const rev = revenusOf('2026-09');
  openSheet(`
    <div class="flex items-center gap-3"><span class="icon-tile ${d.tone}">${icon(d.icon, 'w-[22px] h-[22px]')}</span><div><h2 class="sheet-title">${type}</h2><p class="sub">${d.desc}</p></div></div>
    ${type === 'Acompte' ? `<div class="card p-4 mt-4 flex items-center justify-between"><div><p class="sub">Relevés validés en attente</p><p class="text-[20px] font-extrabold">${euro(rev.total)}</p></div><span class="pill st-validee">${rev.rows.length} missions</span></div>` : ''}
    <label class="label mt-5">Précision <span class="font-normal">(facultatif)</span></label>
    <textarea id="req-msg" class="field" rows="3" placeholder="Ajoutez un détail utile à votre demande…"></textarea>
    <p class="sub mt-2">Votre agence traite la demande et vous notifie dès qu’elle est prête.</p>`,
    `<button class="btn btn-primary flex-1" onclick="submitRequest()">${icon('arrowRight', 'w-[18px] h-[18px]')} Envoyer la demande</button>`);
}
function submitRequest(){
  DEMANDES.push({ id:uid(), type:reqType, date:TODAY, statut:'en_cours' });
  closeSheet(); tap(); render();
  toast(`Demande « ${reqType} » envoyée à votre agence`, { type:'success', action: S.tab !== 'admin' || S.stack.length ? { label:'Suivre', fn:() => setTab('admin') } : null });
}
function openCoffreo(){ toast('Ouverture de Coffreo (lien externe — maquette)'); }

/* ---------- Contrats à signer (rappel Coffreo) ---------- */
function contratsCard(cls){
  const l = contratsASigner(); if(!l.length) return '';
  const urg = l.filter(c => c.urgent).length;
  return `<button class="card press w-full p-4 mb-3 flex items-center gap-3 text-left ${cls || ''}" style="${urg ? 'border-color:var(--bad-fg);' : ''}" onclick="openContrats()">
    <span class="icon-tile st-bad">${icon('pen', 'w-[22px] h-[22px]')}</span>
    <div class="flex-1 min-w-0">
      <p class="font-bold text-[15.5px]">${l.length} contrat${l.length > 1 ? 's' : ''} à signer</p>
      <p class="text-[13px] ${urg ? 'font-semibold' : 'text-secondary'}" style="${urg ? 'color:var(--bad-fg)' : ''}">${urg ? `Dont ${urg} urgent${urg > 1 ? 's' : ''} · signature sur Coffreo` : 'Signature électronique sur Coffreo'}</p>
    </div>
    <span class="text-secondary">${icon('chevronRight', 'w-5 h-5')}</span>
  </button>`;
}
function openContrats(){
  const l = contratsASigner();
  if(!l.length){ openCoffreo(); return; }
  openSheet(`
    <h2 class="sheet-title">Contrats à signer</h2>
    <p class="sub">${l.length} contrat${l.length > 1 ? 's' : ''} de mission · Coffreo</p>
    <div class="notice st-bad mt-4">${icon('alertTriangle', 'w-4 h-4')}<span>À signer au plus tard <b>2 jours ouvrés</b> après le début de la mission.</span></div>
    <div class="list mt-3">${l.map(({ m, urgent }) => `
      <div class="row">
        ${dateBlock(m.dateDebut, m.statut, true)}
        <div class="flex-1 min-w-0"><p class="font-semibold text-[14.5px] truncate">${m.qualification}</p><p class="sub truncate">${m.etablissement}</p></div>
        <span class="pill ${urgent ? 'st-bad' : 'st-proposee'}">${urgent ? 'Urgent' : 'À signer'}</span>
      </div>`).join('')}</div>
    <p class="sub mt-3">La signature se fait sur Coffreo avec vos identifiants habituels.</p>`,
    `<button class="btn btn-primary flex-1" onclick="closeSheet(); openCoffreo()">${icon('externalLink', 'w-[18px] h-[18px]')} Signer sur Coffreo</button>`);
}

/* =========================================================
   ÉCRANS EMPILÉS — Notifications, Profil
   ========================================================= */
function screenNotifs(){
  return `${backHdr('Notifications', NOTIFS.some(n => n.unread) ? `<button class="link text-[14px]" onclick="NOTIFS.forEach(n=>n.unread=false); render()">Tout lire</button>` : '')}
  <div class="scroll">
    <div class="list">${NOTIFS.map((n, i) => `
      <button class="row" style="align-items:flex-start" onclick="NOTIFS[${i}].unread=false; NOTIFS[${i}].go()">
        <span class="icon-tile sm ${n.tone}">${icon(n.icon, 'w-[18px] h-[18px]')}</span>
        <div class="flex-1 min-w-0"><div class="flex items-center justify-between gap-2"><p class="font-bold text-[14.5px]">${n.title}</p><span class="sub shrink-0">${n.time}</span></div><p class="sub mt-0.5">${n.text}</p></div>
        ${n.unread ? '<span class="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" style="background:var(--brand-primary)"></span>' : ''}
      </button>`).join('')}
    </div>
  </div>`;
}
const DEPTS = {
  hebergement:{ l:'Hébergement', t:'Logiciels maîtrisés', v:['Opera PMS', 'Fidelio', 'Mews'] },
  hotellerie:{ l:'Hôtellerie', t:'Niveau d’étoiles maîtrisé', v:['★', '★★', '★★★', '★★★★'] },
  restauration:{ l:'Restauration', t:'Cadence soutenue · Types maîtrisés', v:['Gastronomique', 'Brasserie', 'Banquet'] }
};
function screenProfil(){
  const p = S.profil, dep = DEPTS[p.dept];
  const field = (l, v, type) => `<label class="row"><span class="w-[92px] shrink-0 text-[14px] text-secondary">${l}</span><input class="flex-1 min-w-0 bg-transparent outline-none text-[15px] font-medium text-right" type="${type || 'text'}" value="${v}" onchange="toast('Modification enregistrée', {type:'success'})"></label>`;
  const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  return `${backHdr('Mon profil')}
  <div class="scroll">
    <div class="flex flex-col items-center pt-1 pb-2">
      <div class="relative">${avatarHTML(96)}<label class="cam-btn" aria-label="Changer la photo">${icon('camera', 'w-4 h-4')}<input type="file" accept="image/*" hidden onchange="onPhoto(event)"></label></div>
      <p class="text-[21px] font-extrabold mt-3">Thomas Yamini</p>
      <div class="flex gap-1.5 mt-1.5 flex-wrap justify-center">
        <span class="pill st-validee">${icon('checkBig', 'w-3.5 h-3.5')} Profil apte — actif</span>
        <span class="pill st-annulee">${icon('utensils', 'w-3.5 h-3.5')} Restauration · Hébergement</span>
      </div>
      <p class="sub text-center mt-2.5 px-6">Votre photo est visible par les clients sur leurs plannings pour vous reconnaître en mission.${p.photo ? ` <button class="link" onclick="S.profil.photo=null; render()">Retirer</button>` : ''}</p>
    </div>

    <p class="section-title">Coordonnées</p>
    <div class="list">${field('Prénom', 'Thomas')}${field('Nom', 'Yamini')}${field('Email', 'thomas.yamini@example.com', 'email')}${field('Téléphone', '06 12 34 56 78', 'tel')}${field('Adresse', '12 rue de la Paix, 75002 Paris')}</div>

    <p class="section-title">Mobilité</p>
    <div class="list"><div class="row"><span class="icon-tile sm st-validee">${icon('car', 'w-[18px] h-[18px]')}</span><div class="flex-1"><p class="font-semibold text-[15px]">Véhiculé</p><p class="sub">Critère utilisé par les équipes planning</p></div><button class="switch ${p.vehicule ? 'on' : ''}" onclick="S.profil.vehicule=!S.profil.vehicule; this.classList.toggle('on'); tap(); toast('Modification enregistrée', {type:'success'})" aria-label="Véhiculé"></button></div></div>

    <p class="section-title"><span>Qualifications</span>${icon('lock', 'w-4 h-4')}</p>
    <div class="card p-4">
      <div class="flex flex-wrap gap-2">${['Sous-Chef', 'Chef de rang', 'Banquet'].map(q => `<span class="pill st-bad" style="height:28px;font-size:12.5px">${q}</span>`).join('')}${['Hôte / Hôtesse', 'Housekeeping'].map(q => `<span class="pill st-info" style="height:28px;font-size:12.5px">${q}</span>`).join('')}</div>
      <p class="sub mt-3">Déclarées à l’inscription, non modifiables. Pour une mise à jour, contactez votre agence.</p>
    </div>

    <p class="section-title"><span>Compétences par secteur</span>${icon('lock', 'w-4 h-4')}</p>
    <div class="card p-4">
      <div class="seg">${Object.keys(DEPTS).map(k => `<button class="${p.dept === k ? 'on' : ''}" onclick="S.profil.dept='${k}'; render()">${DEPTS[k].l}</button>`).join('')}</div>
      <p class="label mt-4">${dep.t}</p>
      <div class="flex flex-wrap gap-2">${dep.v.map(v => `<span class="chip" style="height:32px;font-size:13px">${v}</span>`).join('')}</div>
      <p class="sub mt-3">Alimentées automatiquement par votre historique de missions.</p>
    </div>

    <p class="section-title">Préférences</p>
    <div class="list">
      <div class="row"><span class="icon-tile sm st-brand">${icon('bell', 'w-[18px] h-[18px]')}</span><div class="flex-1"><p class="font-semibold text-[15px]">Notifications</p><p class="sub">Nouvelles missions, rappels de dispos</p></div><button class="switch ${p.push ? 'on' : ''}" onclick="S.profil.push=!S.profil.push; this.classList.toggle('on'); tap()" aria-label="Notifications"></button></div>
      <div class="row"><span class="icon-tile sm st-annulee">${icon(theme === 'dark' ? 'moon' : 'sun', 'w-[18px] h-[18px]')}</span><div class="flex-1"><p class="font-semibold text-[15px]">Apparence</p></div>
        <div class="seg" style="width:150px"><button class="${theme === 'light' ? 'on' : ''}" onclick="setTheme('light')">Clair</button><button class="${theme === 'dark' ? 'on' : ''}" onclick="setTheme('dark')">Sombre</button></div></div>
    </div>
    <div class="list mt-3">
      <a class="row" href="tel:${AGENCE_TEL}"><span class="icon-tile sm st-info">${icon('phone', 'w-[18px] h-[18px]')}</span><p class="flex-1 font-semibold text-[15px]">Appeler mon agence</p><span class="text-secondary">${icon('chevronRight', 'w-4 h-4')}</span></a>
      <button class="row" onclick="openOnboarding()"><span class="icon-tile sm st-proposee">${icon('sparkles', 'w-[18px] h-[18px]')}</span><p class="flex-1 font-semibold text-[15px]">Revoir l’écran de bienvenue</p><span class="text-secondary">${icon('chevronRight', 'w-4 h-4')}</span></button>
      <button class="row btn-danger-text" onclick="toast('Déconnexion (maquette)')">${icon('logOut', 'w-5 h-5')}<p class="flex-1 font-semibold text-[15px]">Se déconnecter</p></button>
    </div>
    <p class="text-center sub mt-6">Adaptel Intérimaire · maquette v1.0</p>
  </div>`;
}
function onPhoto(e){
  const f = e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = ev => { S.profil.photo = ev.target.result; render(); toast('Photo de profil mise à jour', { type:'success' }); };
  r.readAsDataURL(f);
}

const SCREENS = { accueil:screenAccueil, planning:screenPlanning, dispos:screenDispos, revenus:screenRevenus, admin:screenAdmin };
const PUSHED = { notifs:screenNotifs, profil:screenProfil };

/* =========================================================
   Bottom sheet
   ========================================================= */
function openSheet(body, foot){
  if(screenLocked()){ toast('Renseignez d’abord vos disponibilités'); return; }
  const L = $('#sheet-layer');
  L.innerHTML = `<div class="sheet-backdrop" onclick="closeSheet()"></div>
    <div class="sheet" role="dialog" aria-modal="true"><div class="grab-zone"><div class="grabber"></div></div>
    <div class="sheet-body">${body}</div>${foot ? `<div class="sheet-foot">${foot}</div>` : ''}</div>`;
  L.getBoundingClientRect();
  L.classList.add('open');
  bindSheetDrag(L.querySelector('.sheet'));
  if(L.querySelector('#ev-stars')) paintEval();
}
function setSheet(body, foot){
  const s = $('#sheet-layer .sheet'); if(!s) return;
  const b = s.querySelector('.sheet-body'), st = b.scrollTop;
  b.innerHTML = body; b.scrollTop = st;
  if(foot !== undefined){
    let f = s.querySelector('.sheet-foot');
    if(foot){ if(!f){ f = document.createElement('div'); f.className = 'sheet-foot'; s.appendChild(f); } f.innerHTML = foot; }
    else if(f) f.remove();
  }
  if(b.querySelector('#ev-stars')) paintEval();
}
function closeSheet(){
  const L = $('#sheet-layer'); if(!L || !L.classList.contains('open')) return;
  const s = L.querySelector('.sheet'); if(s) s.style.transform = '';
  L.classList.remove('open');
  setTimeout(() => { if(!L.classList.contains('open')) L.innerHTML = ''; }, 400);
}
function bindSheetDrag(sheet){
  const zone = sheet.querySelector('.grab-zone');
  let y0 = null, dy = 0, t0 = 0;
  zone.addEventListener('pointerdown', e => { y0 = e.clientY; dy = 0; t0 = Date.now(); sheet.classList.add('dragging'); zone.setPointerCapture(e.pointerId); });
  zone.addEventListener('pointermove', e => { if(y0 === null) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${dy}px)`; });
  const end = () => {
    if(y0 === null) return; y0 = null; sheet.classList.remove('dragging');
    const fast = dy > 40 && (Date.now() - t0) < 250;
    if(dy > 110 || fast) closeSheet(); else sheet.style.transform = '';
  };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
}

/* =========================================================
   Toasts (avec « Annuler »)
   ========================================================= */
let toastTimer = null;
function toast(msg, o){
  o = o || {};
  const host = $('#toast-host');
  host.innerHTML = ''; clearTimeout(toastTimer);
  const el = document.createElement('div');
  el.className = 'toast';
  const act = o.undo ? { label:'Annuler', fn:() => { o.undo(); toast('Action annulée'); } } : o.action;
  el.innerHTML = `${o.type === 'success' ? `<span style="color:#34d399">${icon('checkBig', 'w-5 h-5')}</span>` : `<span style="opacity:.75">${icon('info', 'w-5 h-5')}</span>`}<span class="flex-1">${msg}</span>${act ? `<button class="act">${act.label}</button>` : ''}`;
  if(act) el.querySelector('.act').onclick = () => { el.remove(); act.fn(); };
  host.appendChild(el);
  toastTimer = setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, act ? 5000 : 3000);
}

/* =========================================================
   Première connexion (onboarding)
   ========================================================= */
let OB = null;
function openOnboarding(){
  closeSheet();
  OB = { step:0, jours:['Lun','Mar','Mer','Jeu','Ven'], start:'09:00', end:'17:00', preset:null };
  const L = $('#overlay-layer');
  L.innerHTML = `<div class="onb">${onbHTML()}</div>`;
  L.getBoundingClientRect(); L.classList.add('open');
}
function closeOnboarding(){ const L = $('#overlay-layer'); L.classList.remove('open'); setTimeout(() => { L.innerHTML = ''; }, 450); }
function onbGo(step){ OB.step = step; tap(); $('#overlay-layer .onb').innerHTML = onbHTML(); }
function onbHTML(){
  if(OB.step === 0) return `
    <div class="onb-top"><p class="text-[13px] font-bold uppercase tracking-[.2em] opacity-80 relative z-[1]">Adaptel</p>
      <p class="text-[30px] font-extrabold leading-tight mt-3 relative z-[1]">Bienvenue,<br>Thomas !</p>
      <p class="opacity-90 mt-2 relative z-[1]">Votre espace intérimaire, dans votre poche.</p></div>
    <div class="onb-body flex flex-col gap-4">
      ${[['briefcase', 'Acceptez vos missions en un geste', 'Les équipes Adaptel vous positionnent : vous confirmez ou refusez.'],
         ['calendarCheck', 'Gérez vos disponibilités', 'En quelques secondes, jour par jour ou chaque semaine.'],
         ['wallet', 'Suivez vos revenus et démarches', 'Relevés validés, acomptes, attestations, Coffreo.']].map(([ic, t, s]) => `
        <div class="flex gap-3.5 items-start"><span class="icon-tile st-brand">${icon(ic, 'w-[22px] h-[22px]')}</span><div><p class="font-bold text-[15.5px]">${t}</p><p class="sub mt-0.5">${s}</p></div></div>`).join('')}
    </div>
    <div class="onb-foot"><button class="btn btn-primary w-full" onclick="onbGo(1)">Commencer ${icon('arrowRight', 'w-[18px] h-[18px]')}</button></div>`;
  if(OB.step === 1) return `
    <div class="flex items-center justify-between px-4 pt-14"><button class="icon-btn" onclick="onbGo(0)">${icon('chevronLeft', 'w-6 h-6')}</button><span class="sub font-semibold">Étape 1 sur 1</span><span class="w-[42px]"></span></div>
    <div class="onb-body pt-2">
      <p class="text-[26px] font-extrabold leading-tight">Quand êtes-vous disponible ?</p>
      <p class="sub mt-2 text-[14px]">Étape obligatoire : sans disponibilités, les équipes planning ne peuvent pas vous proposer de missions. Vous pourrez ajuster jour par jour ensuite.</p>
      <p class="label mt-6">Jours habituels</p>
      <div class="flex justify-between">${WEEK.map(j => `<button class="chip day-chip ${OB.jours.includes(j) ? 'on' : ''}" onclick="OB.jours = OB.jours.includes('${j}') ? OB.jours.filter(x=>x!=='${j}') : [...OB.jours,'${j}']; onbGo(1)">${j.slice(0, 2)}</button>`).join('')}</div>
      <p class="label mt-6">Créneau</p>
      <div class="chips wrap">${PRESETS.map(p => `<button class="chip ${OB.preset === p.k ? 'on' : ''}" onclick="OB.preset='${p.k}'; OB.start='${p.s}'; OB.end='${p.e}'; onbGo(1)">${p.l}</button>`).join('')}</div>
      <div class="grid grid-cols-2 gap-3 mt-3">
        <div><label class="label">De</label><input type="time" class="field" value="${OB.start}" onchange="OB.start=this.value; OB.preset=null"></div>
        <div><label class="label">À</label><input type="time" class="field" value="${OB.end}" onchange="OB.end=this.value; OB.preset=null"></div>
      </div>
    </div>
    <div class="onb-foot"><button class="btn btn-primary w-full" ${OB.jours.length ? '' : 'disabled'} onclick="onbSave()">Enregistrer mes disponibilités</button></div>`;
  return `
    <div class="onb-body flex flex-col items-center justify-center text-center">
      <div class="success-ring">${icon('check', 'w-11 h-11')}</div>
      <p class="text-[26px] font-extrabold mt-6">C’est prêt !</p>
      <p class="sub text-[14.5px] mt-2 max-w-[280px]">${daysLabel(OB.jours)}, de ${OB.start} à ${OB.end}. Les équipes planning peuvent désormais vous proposer des missions.</p>
    </div>
    <div class="onb-foot"><button class="btn btn-primary w-full" onclick="closeOnboarding(); S.tab='accueil'; S.stack=[]; render('fade')">Découvrir l’application</button></div>`;
}
function onbSave(){
  if(OB.end <= OB.start){ toast('L’heure de fin doit être après l’heure de début'); return; }
  DISPO_ENTRIES.push({ id:uid(), type:'dispo', recurrence:'hebdomadaire', jours:WEEK.filter(j => OB.jours.includes(j)), heureDebut:OB.start, heureFin:OB.end });
  S.dispoValidated[dispoWeekDue()] = true;
  onbGo(2); render();
}

/* =========================================================
   Thème, cadre, démarrage
   ========================================================= */
function setTheme(t){
  document.documentElement.dataset.theme = t;
  try{ localStorage.setItem('adaptel-interimaire-theme', t); }catch(e){}
  render();
}
function toggleTheme(){ setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); }
function fitDevice(){
  const dev = $('.device'), wrap = $('.device-wrap');
  if(window.innerWidth <= 700){ dev.style.transform = ''; wrap.style.width = ''; wrap.style.height = ''; return; }
  const s = Math.min(1, (window.innerHeight - 40) / 868);
  dev.style.transform = `scale(${s})`;
  wrap.style.width = 414 * s + 'px'; wrap.style.height = 868 * s + 'px';
}
/* Raccourcis du panneau de démonstration */
const DEMO = {
  accueil:() => setTab('accueil'),
  proposition:() => { S.tab = 'accueil'; S.stack = []; render('fade'); const p = MISSIONS.find(m => m.statut === 'proposee'); if(p) setTimeout(() => openMission(p.id), 150); else toast('Plus aucune proposition (réinitialisez la maquette)'); },
  agenda:() => { S.planMode = 'agenda'; if(S.tab === 'planning') render(); else setTab('planning'); },
  historique:() => goHistorique('toutes'),
  noter:() => { goHistorique('anoter'); const m = MISSIONS.find(x => x.statut === 'terminee' && !x.evaluation); if(m) setTimeout(() => openMission(m.id), 150); },
  dispos:() => goDispoWeek(mondayOf(addDays(TODAY, 7))),
  jour:() => { goDispoWeek(mondayOf(addDays(TODAY, 7))); setTimeout(() => openDay('2026-10-03'), 150); },
  revenus:() => setTab('revenus'),
  admin:() => setTab('admin'),
  contrats:() => { S.tab = 'accueil'; S.stack = []; render('fade'); setTimeout(openContrats, 150); },
  profil:() => { S.tab = 'accueil'; S.stack = []; push('profil'); },
  notifs:() => { S.stack = []; push('notifs'); },
  onboarding:() => openOnboarding(),
  blocage:() => { delete S.dispoValidated[dispoWeekDue()]; setTab('accueil'); }
};

document.addEventListener('DOMContentLoaded', () => {
  let t = 'light';
  try{ t = localStorage.getItem('adaptel-interimaire-theme') === 'dark' ? 'dark' : 'light'; }catch(e){}
  document.documentElement.dataset.theme = t;
  fitDevice(); window.addEventListener('resize', fitDevice);
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeSheet(); });
  render();
});
