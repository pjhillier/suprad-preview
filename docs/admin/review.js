'use strict'
const $=s=>document.getElementById(s),fr=new URLSearchParams(location.search).get('lang')==='fr',t=(e,f)=>fr?f:e
document.documentElement.lang=t('en-CA','fr-CA')
const root=t('../','../fr/')
$('home').href=root+'index.html';$('home').textContent=t('Home','Accueil')
$('language').textContent=t('Français','English')
$('tag').textContent=t('Website review · 0.5.4','Version à l’essai · 0.5.4')
$('name').textContent=t('Admin Interface','Interface d’administration')
$('intro').textContent=t('Anyone with the preview link can try this demo. Use fictional examples only. No account, message or order is created. Leaving a tab clears that exercise.','Toute personne qui a le lien peut essayer cette démo. Utilisez uniquement des exemples fictifs. Aucun compte, message ou achat ne sera créé. Changer d’onglet réinitialise l’exercice.')
$('back').textContent=t('← Open the practice dashboard','← Ouvrir le tableau de bord d’essai (en anglais)')
const tabs={news:t('What’s new','Nouveautés'),translate:t('Translation','Traduction'),accounts:t('Accounts & roles','Comptes et rôles'),documents:t('File checks','Vérification'),guide:t('Volunteer guide','Guide pratique')}
const panel=$('panel')
let session=0
function openTab(key,focus=true){
 session++
 if(!Object.hasOwn(tabs,key))key='news'
 $('language').href='?lang='+t('fr','en')+'#'+key
 for(const b of $('nav').children)if(b.id==='tab-'+key)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')
 panel.innerHTML='<h2>'+tabs[key]+'</h2>'
 ;({news,translate,accounts,documents,guide})[key]()
 if(focus)panel.focus()
}
for(const [k,name] of Object.entries(tabs)){
 const b=document.createElement('button');b.textContent=name;b.id='tab-'+k;b.onclick=()=>{if(location.hash!=='#'+k)location.hash=k};$('nav').append(b)
}
window.onhashchange=()=>openTab(location.hash.slice(1))
function news(){
 const cards=[
 [t('Website health','État du site'),t('Review missing files, pending translations and older events in practice content. Hosting checks remain unknown.','Repérez les fichiers manquants, les traductions à réviser et les activités passées dans les exemples. L’état de l’hébergement reste inconnu.'),'index.html#health',t('Review checks','Vérifier les exemples (en anglais)')],
 [t('Reading options','Options de lecture'),t('Choose a text size, try high contrast or print a page. Your display choices are saved in this browser when available.','Choisissez la taille du texte, activez le contraste élevé ou imprimez une page. Le navigateur conserve vos préférences si possible.'),root+'index.html',t('Try the homepage','Voir la page d’accueil')],
 [t('Obituaries','Avis de décès'),t('Try a fictional tribute with dates, a photo and a link to a public notice. Check both languages.','Essayez un hommage fictif avec des dates, une photo et un lien vers un avis public. Vérifiez les deux langues.'),'index.html#obituaries',t('Try an obituary','Créer un avis (en anglais)')],
 [t('Where will it appear?','Où trouver la publication?'),t('Choose Sample site, then a section. Newsletters use the issue year, albums use the group and year, and events have their own section. News announcements are separate.','Dans Sample site, choisissez une rubrique. Les bulletins sont classés par année, les albums par groupe et par année, et les activités ont leur propre rubrique. Les annonces sont distinctes.'),'index.html',t('Open the dashboard','Ouvrir le tableau de bord (en anglais)')],
 [t('Remembrance roll','Répertoire des noms'),t('Try the revised name and year import. Paste the four Excel columns together or choose a CSV. Obituaries are separate.','Essayez l’importation des noms et des années. Collez les quatre colonnes Excel ensemble ou choisissez un fichier CSV. Les avis de décès restent séparés.'),'index.html#roll',t('Try the importer','Essayer l’importation (en anglais)')],
 [t('01 · Choose your colours','01 · Choisir une couleur'),t('Try all four shades on eight garments and caps. Add two colours of the same shirt to the trial basket. Supplier stock and prices remain unconfirmed.','Essayez quatre teintes sur huit vêtements et casquettes. Ajoutez deux couleurs du même chandail au panier. Les stocks et les prix restent à confirmer.'),root+'shop/index.html',t('Visit the Kit Shop','Visiter la boutique')],
 [t('02 · Review a translation','02 · Réviser une traduction'),t('Try an announcement in either direction. Check what happens when you change the source after approval. The examples are prewritten.','Essayez une annonce dans les deux sens. Modifiez la source après approbation et observez le statut. Les exemples sont préétablis.'),'#translate',tabs.translate],
 [t('03 · Manage access','03 · Gérer les accès'),t('Create a practice account, change its role and simulate a password reset. Check who can approve an archive.','Créez un compte fictif, changez son rôle et simulez une réinitialisation. Vérifiez qui peut approuver les archives.'),'#accounts',tabs.accounts],
 [t('04 · Check documents','04 · Vérifier les documents'),t('Find missing or modified files. You can also compare a downloaded copy of the library with the 134 reference files.','Repérez les fichiers absents ou modifiés. Comparez aussi une copie locale de la bibliothèque aux 134 fichiers de référence.'),'#documents',tabs.documents]]
 panel.innerHTML+='<div class="grid">'+cards.map(([a,b,c,d])=>'<div class="tile"><h3>'+a+'</h3><p>'+b+'</p><a href="'+c+'">'+d+' →</a></div>').join('')+'</div><h3>'+t('Feedback for the next release','Commentaires pour la prochaine version')+'</h3><p>'+t('Please confirm supplier choices, translation reviewers, mailbox coverage and who can publish. Reply to the review email with the page link, what you tried and what you expected.','Veuillez confirmer les choix du fournisseur, les responsables de la révision, la gestion des boîtes courriel et les droits de publication. Répondez au courriel de consultation en indiquant le lien, votre essai et le résultat attendu.')+'</p><a href="'+root+'association/privacy/index.html">'+t('Review the proposed privacy policy','Lire le projet de politique de confidentialité')+'</a>'
}
const pairs=[
 ['January Gaggle at the Legion','Rencontre de janvier à la Légion','Join us for coffee at 10 a.m. Bring a story or a photo to share.','Venez prendre un café à 10 h. Apportez une photo ou une anecdote à partager.'],
 ['Winter newsletter','Bulletin d’hiver','The winter newsletter is available in English only.','Le bulletin d’hiver est disponible en anglais seulement.'],
 ['Annual reunion','Retrouvailles annuelles','Coffee and registration begin at 9 a.m.','Café et inscription dès 9 h.']]
function translate(){
 panel.innerHTML+='<p class="tagline">'+t('Simulation only. No AI service is connected. Use a preset to generate a draft or type a translation yourself.','Simulation sans connexion à un service d’IA. Choisissez un exemple pour générer une ébauche ou saisissez votre traduction.')+'</p><div class="row"><select id="pair" aria-label="'+t('Example','Exemple')+'">'+pairs.map(r=>'<option>'+r[+fr]+'</option>').join('')+'</select><select id="direction" aria-label="Direction"><option>English → Français</option><option>Français → English</option></select></div><div class="grid">'+['s','d'].map(k=>'<div><h3 id="'+k+'lang"></h3><label>'+t('Title','Titre')+'<input type="text" id="'+k+'title"></label><label>'+t('Body','Texte')+'<textarea id="'+k+'body"></textarea></label></div>').join('')+'</div><label><input type="checkbox" id="ok"> '+t('I have checked the sample for personal information.','J’ai vérifié que l’exemple ne contient aucun renseignement personnel.')+'</label><div class="row"><button class="go" id="generate">'+t('Generate sample draft','Générer une ébauche')+'</button><button id="approve">'+t('Mark both reviewed','Valider les deux versions')+'</button><button id="reset">'+t('Reset','Réinitialiser')+'</button></div><p id="state" role="status"></p><a href="#guide">'+tabs.guide+' →</a>'
 const ids=['stitle','sbody','dtitle','dbody'],msg=v=>$('state').textContent=v
 let approved=false
 function status(){
 const complete=ids.every(i=>$(i).value.trim())
 $('approve').disabled=!complete
 msg(!complete?t('Translation required','Traduction requise'):approved?t('Update required · Check both versions again.','Mise à jour requise · Vérifiez les deux versions de nouveau.'):t('Review required · Check names, dates, meaning and links.','Révision requise · Vérifiez les noms, les dates, le sens et les liens.'))
 }
 function values(){
 const r=pairs[$('pair').selectedIndex],i=$('direction').selectedIndex
 return [r[i],r[2+i],r[1-i],r[3-i]]
 }
 function reset(){
 const i=$('direction').selectedIndex
 $('slang').textContent=i?'Français':'English';$('dlang').textContent=i?'English':'Français'
 ids.forEach((id,j)=>{$(id).value=j<2?values()[j]:'';$(id).lang=(j<2?!i:i)?'en-CA':'fr-CA'})
 approved=false;$('ok').checked=false;status()
 }
 $('pair').onchange=$('direction').onchange=$('reset').onclick=reset
 ids.forEach(id=>$(id).oninput=()=>{$('ok').checked=false;status()})
 $('generate').onclick=()=>{
 if(!$('ok').checked)return msg(t('Check the privacy box first.','Cochez la case de confidentialité.'))
 $('ok').checked=false
 const v=values()
 if(v[0]!==$('stitle').value||v[1]!==$('sbody').value)return msg(t('Custom text stays local. Translate manually or reset to the sample.','Votre texte reste local. Traduisez-le manuellement ou réinitialisez l’exemple.'))
 if(($('dtitle').value||$('dbody').value)&&!confirm(t('Replace your draft?','Remplacer votre ébauche ?')))return
 $('dtitle').value=v[2];$('dbody').value=v[3];approved=false;status()
 }
 $('approve').onclick=()=>{approved=true;msg(t('Bilingual · Reviewed in this exercise only.','Bilingue · Révision simulée seulement.'))}
 $('direction').selectedIndex=+fr;reset()
}
function accounts(){
 const names=[t('Administrator','Administrateur'),t('Website editor','Responsable de la rédaction'),t('Archive editor','Responsable des archives'),t('Subscriber','Abonné')]
 const permissions=[t('View public pages','Consulter les pages publiques'),t('Submit a full archive for review','Soumettre les archives à la révision'),t('Publish content and approve archives','Publier et approuver les archives'),t('Manage users and site settings','Gérer les comptes et le site')]
 panel.innerHTML+='<p>'+t('Practice as the administrator. No credentials are needed. This role model must be verified on the private WordPress site.','Exercez-vous comme administrateur. Aucun identifiant requis. Les droits devront être vérifiés sur le site WordPress privé.')+'</p><div class="row"><button class="go" id="create">'+t('Add practice account','Créer un compte fictif')+'</button><select id="user" aria-label="'+t('Practice account','Compte fictif')+'"></select></div><label>'+t('Assigned role','Rôle attribué')+' <select id="role">'+names.map(n=>'<option>'+n+'</option>').join('')+'</select></label><ul id="abilities"></ul><div class="row"><button id="resetmail">'+t('Simulate password reset','Simuler la réinitialisation')+'</button><button id="disable"></button></div><p role="status" id="result"></p><p>'+t('On WordPress, use your own profile to change your password. An administrator can send a reset link through Manage users. Never email a password.','Dans WordPress, modifiez votre mot de passe dans votre profil. Un administrateur peut envoyer un lien de réinitialisation par la gestion des comptes. Ne transmettez jamais de mot de passe par courriel.')+'</p>'
 const users=[]
 function draw(message){
 const u=users[$('user').selectedIndex]
 $('role').selectedIndex=u.role
 $('role').disabled=$('resetmail').disabled=!u.on
 $('abilities').innerHTML=permissions.map((p,i)=>'<li>'+p+' — <b>'+(u.on&&i<=3-u.role?t('Yes','Oui'):t('No','Non'))+'</b></li>').join('')
 $('disable').textContent=u.on?t('Suspend access','Suspendre l’accès'):t('Restore access','Rétablir l’accès')
 $('result').textContent=message
 }
 $('create').onclick=()=>{users.push({role:3,on:true});$('user').add(new Option(t('Volunteer ','Bénévole ')+users.length));$('user').selectedIndex=users.length-1;draw(t('Sample account ready. Choose a role.','Compte fictif prêt. Choisissez un rôle.'))}
 $('user').onchange=()=>draw(t('Account selected.','Compte sélectionné.'))
 $('role').onchange=()=>{users[$('user').selectedIndex].role=$('role').selectedIndex;draw(t('Permissions updated in this exercise.','Droits mis à jour dans cet exercice.'))}
 $('resetmail').onclick=()=>draw(t('Reset simulated. No link was sent.','Réinitialisation simulée. Aucun lien envoyé.'))
 $('disable').onclick=()=>{const u=users[$('user').selectedIndex];u.on=!u.on;draw(u.on?t('Access restored.','Accès rétabli.'):t('Access suspended.','Accès suspendu.'))}
 $('create').click()
}
function documents(){
 const token=session
 panel.innerHTML+='<p>'+t('Try a simulated problem, then run the check. The examples do not change the public library.','Simulez un problème et lancez la vérification. Ces exemples ne modifient pas la bibliothèque publique.')+'</p><div class="row"><select id="scenario" aria-label="'+t('Scenario','Scénario')+'"><option>'+t('Missing and changed files','Fichiers absents et modifiés')+'</option><option>'+t('All files restored','Tous les fichiers rétablis')+'</option></select><button id="check" class="go">'+t('Run simulation','Lancer la simulation')+'</button></div><p id="checkstatus" role="status">'+t('Ready · 134 documents','Prêt · 134 documents')+'</p><ul id="results"></ul><details><summary>'+t('Optional · Verify a local copy','Facultatif · Vérifier une copie locale')+'</summary><p>'+t('On a desktop, choose the documents folder inside docs from an extracted copy of the review repository. Your browser checks each PDF and DOCX against the reference using SHA-256. Files stay on this device. A match confirms identical bytes only.','Sur ordinateur, sélectionnez le dossier documents sous docs dans une copie décompressée du dépôt. Le navigateur compare chaque PDF et DOCX à la référence par SHA-256. Les fichiers restent sur cet appareil. Une correspondance indique uniquement que les données sont identiques.')+'</p><input type="file" id="folder" webkitdirectory multiple aria-label="Documents"></details>'
 const keys=Object.keys(libraryIndex)
 const result=(missing,changed,sample)=>{
 $('checkstatus').textContent=(sample?t('Simulation','Simulation'):t('Local check','Vérification locale'))+' · '+(keys.length-missing.length-changed.length)+' / '+keys.length+t(' match',' identiques')
 $('results').replaceChildren()
 for(const name of [...missing,...changed]){
 const li=document.createElement('li');li.textContent=(missing.includes(name)?t('Missing','Absent'):t('Changed','Modifié'))+' · '+name;$('results').append(li)
 }
 }
 $('check').onclick=()=>{const bad=!$('scenario').selectedIndex;result(bad?[keys[0]]:[],bad?[keys.at(-1)]:[],true)}
 $('folder').onchange=async e=>{
 const files=Array.from(e.target.files),map=new Map(files.map(f=>[f.webkitRelativePath.split('/').slice(1).join('/'),f]))
 if(!keys.some(k=>map.has(k))){$('checkstatus').textContent=t('Choose the documents folder directly.','Sélectionnez directement le dossier documents.');return}
 const missing=[],changed=[]
 $('check').disabled=true;e.target.disabled=true;$('results').replaceChildren()
 try{
 for(const [i,k] of keys.entries()){
 if(session!==token)return
 $('checkstatus').textContent=(i+1)+' / '+keys.length
 if(!map.has(k)){missing.push(k);continue}
 const hash=await crypto.subtle.digest('SHA-256',await map.get(k).arrayBuffer())
 if(Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')!==libraryIndex[k])changed.push(k)
 }
 if(session===token)result(missing,changed,false)
 }catch{if(session===token)$('checkstatus').textContent=t('Could not finish. Try a desktop browser over HTTPS.','Échec. Essayez un navigateur de bureau avec HTTPS.')}
 finally{if(session===token){$('check').disabled=false;e.target.disabled=false}}
 }
}
function guide(){
 const steps=fr?[
 ['Faire un essai','Ouvrez le tableau de bord d’essai en anglais. Choisissez Website manager, puis Create new. Utilisez uniquement des données fictives. Les modifications restent dans le navigateur. Évitez la sauvegarde locale sur un appareil partagé.'],
 ['Publier des nouvelles','Choisissez une annonce, un avis de décès, un album ou un document. Ajoutez un titre, une date et une description dans les deux langues. Vérifiez le consentement avant de publier une photo. Pour les procès-verbaux et les rapports, conservez le fichier original et indiquez sa langue.'],
 ['Préparer une traduction avec ChatGPT','Utilisez la consigne ci-dessous uniquement si l’Association autorise ce service. Retirez les noms privés, les courriels et les renseignements familiaux. Remplacez-les par des repères. Ne joignez aucun PDF. Rétablissez les repères et les liens dans l’éditeur.'],
 ['Réviser et enregistrer','Comparez les deux onglets. Vérifiez les noms, les dates, les grades et les liens avec une personne francophone. Cochez la case de révision. Enregistrez le brouillon, puis vérifiez l’aperçu. La publication d’essai reste locale.'],
 ['Mettre les archives à jour','Dans Archive editor, choisissez Import records. Collez une ou quatre colonnes Excel, ou utilisez un CSV avec les colonnes Nom et Année. Les en-têtes sont facultatifs. Si l’année manque, laissez la case vide. Vérifiez les doublons avant d’importer les brouillons. Les avis de décès restent séparés. Conservez la feuille originale.'],
 ['Réutiliser une fiche','Ouvrez une fiche et choisissez Copy saved entry. Vérifiez la date et ajoutez les pièces jointes. Après publication, choisissez Prepare news draft pour préparer une annonce.'],
 ['Vérifier le site','Dans Website health, choisissez Review pour corriger un exemple. Les vérifications indiquées comme inconnues exigent des données de l’hébergeur. Ne saisissez aucun mot de passe ici.'],
 ['Rétablir une version','Ouvrez Revision history pour rétablir une version. Pour récupérer une fiche archivée, choisissez All my content, Archived, Edit puis Move to drafts. Vérifiez les deux langues avant de publier de nouveau.'],
 ['Assurer la relève','Confiez à l’Association la liste des rôles, des contacts de récupération et des responsables des albums. Vérifiez qu’une autre personne autorisée peut se connecter et restaurer une sauvegarde sur une copie distincte. Retirez les accès temporaires après le transfert.'],
 ['Signaler un problème','Répondez au courriel de consultation avec le lien, la langue, l’appareil et le résultat attendu. Les formulaires de démonstration n’envoient rien.']
 ]:[
 ['Try the dashboard','Open the practice dashboard. Choose Website manager, then Create new. Only use fictional details. Changes stay in your browser. Avoid saving practice data on a shared computer.'],
 ['Prepare a routine update','Choose an announcement, obituary, album or document. Enter a date, title and summary in both languages. Check permission before posting a photo. For minutes, newsletters and reports, keep the original file and label its language. Use a separate announcement to tell members what changed.'],
 ['Use ChatGPT for a translation','Use the prompt below only if the Association approves the service. Remove private names, emails and family details. Use placeholders. Paste approved text only. Never attach a member list or PDF. Restore details and links in the editor.'],
 ['Review and save','Compare both language tabs. Ask a fluent reviewer to check names, ranks, dates, links and meaning. Check the review box. Save a draft and check the preview. Publishing in the demo changes the local practice view only.'],
 ['Update the archive','Select Archive editor and Import records. Paste one or four columns from Excel or choose a CSV with Name and Year. Headings are optional. Leave unknown years blank. Review duplicates before adding drafts. Keep your original spreadsheet. The website manager handles full tributes under Obituaries.'],
 ['Reuse an entry','Edit an existing event, newsletter, album, document or announcement. Choose Copy saved entry. Check the new date and replace any attachments. After publishing, use Prepare news draft to announce a saved item.'],
 ['Check website health','Open Website health. Select Review to fix a practice entry. Unknown hosting checks need evidence from the hosting account. Never enter passwords here.'],
 ['Recover an edit','Use Revision history to restore an earlier version. For an archived item, choose All my content, filter by Archived, then Edit and Move to drafts. Verify both languages before publishing again.'],
 ['Hand over safely','Keep a list of roles, recovery contacts and album owners with the Association. Verify that a second administrator can sign in and restore a backup on a separate copy. Remove temporary access only after handover.'],
 ['Report an issue','Reply to the review email with the page link, language, device and what you expected. The demonstration forms do not send messages.']]
 const prompt=t('Translate this approved public text into Canadian French for SUPRAD veterans and families. Preserve names, placeholders, links, ranks and dates. Use Canadian military terminology. Give the title and body separately. Flag uncertainties. Do not add facts or translate attachments.','Traduisez ce texte public approuvé en anglais canadien pour les vétérans de SUPRAD et leurs familles. Conservez les noms, les repères, les liens, les grades et les dates. Employez la terminologie militaire canadienne. Séparez le titre et le texte. Signalez les incertitudes. N’ajoutez aucun fait et ne traduisez pas les pièces jointes.')
 panel.innerHTML+=steps.map(([title,body],i)=>'<details '+(!i?'open':'')+'><summary>'+(i+1)+' · '+title+'</summary><p>'+body+'</p>'+(i===2?'<textarea readonly id="prompt" aria-label="ChatGPT">'+prompt+'</textarea><button id="copy">'+t('Copy prompt','Copier la consigne')+'</button>':'')+'</details>').join('')
 const print=document.createElement('button')
 print.textContent=t('Print the complete guide','Imprimer le guide complet')
 print.onclick=()=>{
  const closed=[...panel.querySelectorAll('details:not([open])')]
  closed.forEach(el=>el.open=true)
  window.addEventListener('afterprint',()=>closed.forEach(el=>el.open=false),{once:true})
  window.print()
 }
 panel.querySelector('h2').after(print)
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(prompt);$('copy').textContent=t('Copied','Copié')}catch{$('prompt').select();$('copy').textContent='Ctrl+C / ⌘C'}}
}
openTab(location.hash.slice(1),false)
