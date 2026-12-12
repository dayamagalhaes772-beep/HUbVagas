import { z } from 'zod';
const protectedKeys=new Set(['age','birthdate','dateofbirth','gender','race','religion','maritalstatus','disability','origin','nationality','idade','datanascimento','genero','raca','religiao','estadocivil','deficiencia','origem','nacionalidade']);
const normalize=(key:string)=>key.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');
export function removeProtectedData<T>(value:T):T{if(Array.isArray(value))return value.map(removeProtectedData) as T;if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).filter(([k])=>!protectedKeys.has(normalize(k))).map(([k,v])=>[k,removeProtectedData(v)])) as T;return value;}
export const resultSchema=z.object({score:z.number().int().min(0).max(100),fulfilledRequirements:z.array(z.string()),missingRequirements:z.array(z.string()),explanation:z.string().min(1),missingOrAmbiguousData:z.array(z.string())}).strict();
export interface LlmProvider{complete(input:{candidate:unknown;job:unknown}):Promise<unknown>}
export async function evaluate(provider:LlmProvider,candidate:unknown,job:unknown){return resultSchema.parse(await provider.complete({candidate:removeProtectedData(candidate),job}));}
