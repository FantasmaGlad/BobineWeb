#!/usr/bin/env node
import {pathToFileURL} from 'node:url';

export function deploymentOrigin(value) {
  const url=new URL(value);
  if(url.protocol!=='https:' || url.username || url.password || url.port || url.pathname!=='/' || url.search || url.hash)throw new Error('Une origine HTTPS sans chemin ni identifiants est exigée');
  const host=url.hostname;
  if(host!=='bobine.fit'&&!host.endsWith('.bobine.fit'))throw new Error('Destination non autorisée');
  return url.origin;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try{console.log(deploymentOrigin(process.argv[2]));}
  catch(error){console.error(error.message);process.exitCode=1;}
}
