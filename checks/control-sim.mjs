// Control for sim-check.mjs: the same check on the page with strike() ignoring where the click was. It must fail.
import { check, pageSim } from './sim-check.mjs';

const broken = pageSim().replace('let x = cx === undefined ? rx : cx;', 'let x = rx;');
if (broken === pageSim()) throw new Error('control could not find the click position to break');
check(broken);
console.log('control passed: sim-check cannot tell a strike that ignores the click');
