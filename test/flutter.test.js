const test = require('node:test')
const assert = require('node:assert/strict')
const { principles, parseReport } = require('../src/analysis')
const { renderPanel } = require('../src/panel')

test('une hypothèse de rendu est distinguée d’un défaut et ne propose pas de correction automatique', () => {
  const clean = { status:'ok', summary:'Aucun écart.', findings:[] }
  const input = Object.fromEntries(Object.keys(principles).map(id => [id, clean]))
  input.contrast = { pairs: [], unresolved: 'Fond inconnu.' }
  input.paint = { status:'profile', summary:'Repeints à profiler.', findings:[
    {kind:'profile',reason:'La zone animée peut repeindre ses voisins.',suggestion:'Mesurer les paints en mode profile.',ranges:[{start:1,end:1}]}
  ]}
  const report = parseReport(JSON.stringify(input),1)
  const html = renderPanel({lineAt:()=>({text:'CustomPaint()'})},{report,token:'test'})
  assert.match(html,/Hypothèse de performance/)
  assert.match(html,/Mesurer les paints/)
  assert.doesNotMatch(html,/<button class="apply"/)
  input.paint.status='issue'
  assert.throws(()=>parseReport(JSON.stringify(input),1))
  input.paint.findings[0].kind='problem'
  const fixed=renderPanel({lineAt:()=>({text:'CustomPaint()'})},{report:parseReport(JSON.stringify(input),1),token:'test'})
  assert.match(fixed,/<button class="apply"/)
})

test('un avertissement compact affiche le scénario, la ligne et une adaptation', () => {
  const unknown = { status:'unknown', summary:'Contexte insuffisant.', findings:[] }
  const input = Object.fromEntries(Object.keys(principles).map(id => [id, unknown]))
  input.contrast = { pairs: [], unresolved: 'Fond inconnu.' }
  input.compact = { status:'issue',summary:'Rangée trop large.',findings:[{
    kind:'problem',reason:'Les deux blocs de 180 dp dépassent les 320 dp disponibles.',
    suggestion:'Passer en Wrap et vérifier à 320 dp.',ranges:[{start:2,end:2}]
  }]}
  const report = parseReport(JSON.stringify(input),4)
  const html = renderPanel({lineAt:()=>({text:'Row(children: tiles)'})},{report,token:'compact'})
  assert.match(html,/icon warning/)
  assert.match(html,/Ligne 2/)
  assert.match(html,/Petits écrans et débordements/)
  assert.match(html,/Passer en Wrap/)
})
