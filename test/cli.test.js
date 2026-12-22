const { spawnSync } = require('child_process')
const path = require('path')

// Runs the real executable against the compiled output in dist (built by `npm ci`).
describe('json-to-protobuf cli', () => {
  it('prints a protobuf definition for JSON given on stdin', () => {
    expect.assertions(3)

    const result = spawnSync(
      process.execPath,
      [path.join(__dirname, '..', 'bin', 'cli.js')],
      { input: '{"name":"a","child":{"id":1}}', encoding: 'utf-8' },
    )

    expect(result.stderr).toBe('')
    expect(result.status).toBe(0)
    expect(result.stdout).toMatchSnapshot()
  })
})
