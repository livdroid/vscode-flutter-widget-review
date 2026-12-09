const test = require('node:test')
const assert = require('node:assert/strict')
const { principles, parseReport } = require('../src/analysis')
const { renderPanel } = require('../src/panel')

test('a rendering hypothesis offers profiling without an automatic fix', () => {
  const clean = { status:'ok', summary:'No issue.', findings:[] }
  const input = Object.fromEntries(Object.keys(principles).map(id => [id, clean]))
  input.contrast = { pairs: [], unresolved: 'Unknown background.' }
  input.paint = { status:'profile', summary:'Repaints need profiling.', findings:[
    {kind:'profile',reason:'The animation may repaint neighboring views.',suggestion:'Measure paints in profile mode.',ranges:[{start:1,end:1}]}
  ]}
  const report = parseReport(JSON.stringify(input),1)
  const html = renderPanel({lineAt:()=>({text:'CustomPaint()'})},{report,token:'test'})
  assert.match(html,/Performance hypothesis/)
  assert.match(html,/Measure paints/)
  assert.doesNotMatch(html,/<button class="apply"/)
  input.paint.status='issue'
  assert.throws(()=>parseReport(JSON.stringify(input),1))
  input.paint.findings[0].kind='problem'
  const fixed=renderPanel({lineAt:()=>({text:'CustomPaint()'})},{report:parseReport(JSON.stringify(input),1),token:'test'})
  assert.match(fixed,/<button class="apply"/)
})

test('small-screen warnings include a scenario, line and adaptation', () => {
  const unknown = { status:'unknown', summary:'Insufficient context.', findings:[] }
  const input = Object.fromEntries(Object.keys(principles).map(id => [id, unknown]))
  input.contrast = { pairs: [], unresolved: 'Unknown background.' }
  input.compact = { status:'issue',summary:'Row is too wide.',findings:[{
    kind:'problem',reason:'The two blocks of 180 dp exceed the available 320 dp.',
    suggestion:'Use Wrap and verify at 320 dp.',ranges:[{start:2,end:2}]
  }]}
  const report = parseReport(JSON.stringify(input),4)
  const html = renderPanel({lineAt:()=>({text:'Row(children: tiles)'})},{report,token:'compact'})
  assert.match(html,/icon warning/)
  assert.match(html,/Line 2/)
  assert.match(html,/Small screens and overflow/)
  assert.match(html,/Use Wrap/)
})
