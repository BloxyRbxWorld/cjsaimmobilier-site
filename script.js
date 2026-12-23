document.getElementById('formulaire').addEventListener('submit', function (e) {
  e.preventDefault();
  var d = new FormData(e.target);
  var sujet = 'Demande : ' + d.get('objet');
  var corps = d.get('message') + '\n\n' + d.get('nom');
  window.location.href = 'mailto:Contact@cjsaimmobilier.site?subject=' +
    encodeURIComponent(sujet) + '&body=' + encodeURIComponent(corps);
});
