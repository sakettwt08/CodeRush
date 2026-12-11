// Copies the guard into Git's hooks folder so it also works on branches without .githooks/.
import { copyFileSync, chmodSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const target = execFileSync('git', ['rev-parse', '--git-path', 'hooks/pre-commit'], { encoding: 'utf8' }).trim();
copyFileSync('.githooks/pre-commit', target);
chmodSync(target, 0o755);
console.log(`Installed ${target}`);
