import {hasAccess} from '@lostlibrary/access-core';
const user = {active:true,grants:[{module:'finance',actions:['read'],companies:['A']}]};
console.log(hasAccess(user,{module:'finance',action:'read',company:'A'})); // true
console.log(hasAccess(user,{module:'finance',action:'read',company:'B'})); // false
