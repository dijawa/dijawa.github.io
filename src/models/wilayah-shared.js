// Written by tools/build-models.mjs: what the landmarks of the regions borrow.
import { heightAt as heightAt0, summits as summits0 } from './../relief.js';
import { G as G1 } from './../shaders.js';
import { at as at2, glaze as glaze2, local as local2, shrub as shrub2, sign as sign2, soft as soft2, trees as trees2 } from './bsd-landmarks.js';
import { grow as grow3, mass as mass3, rect as rect3, vec as vec3, walls as walls3, within as within3, wordmark as wordmark3 } from './bumn/kit.js';
import { footprints as footprints4 } from './district-plans.js';
import { PROFILE_CHILD as PROFILE_CHILD5, PROFILE_ELDER as PROFILE_ELDER5, PROFILE_MUSICIAN as PROFILE_MUSICIAN5, PROFILE_PKL as PROFILE_PKL5, UPPER_CARRY_TRAY as UPPER_CARRY_TRAY5, UPPER_CHAT as UPPER_CHAT5, UPPER_HAIL_WAVE as UPPER_HAIL_WAVE5, UPPER_PHONE as UPPER_PHONE5, UPPER_WORK_GUARD as UPPER_WORK_GUARD5, deterministicSeedHash as deterministicSeedHash5 } from './human-rig-bat.js';
import { circle as circle6, columns as columns6, embankment as embankment6, facet as facet6, hipped as hipped6, pitched as pitched6, raised as raised6, round as round6, row as row6, slab as slab6, spot as spot6, steps as steps6, wall as wall6 } from './kawasan/bogor.js';
import { gable as gable7 } from './roofs.js';
import { portals as portals8 } from './suramadu.js';
import { BoxGeometry as BoxGeometry9, BufferGeometry as BufferGeometry9, CatmullRomCurve3 as CatmullRomCurve39, Color as Color9, ConeGeometry as ConeGeometry9, CylinderGeometry as CylinderGeometry9, DodecahedronGeometry as DodecahedronGeometry9, DoubleSide as DoubleSide9, DynamicDrawUsage as DynamicDrawUsage9, Euler as Euler9, ExtrudeGeometry as ExtrudeGeometry9, Float32BufferAttribute as Float32BufferAttribute9, IcosahedronGeometry as IcosahedronGeometry9, InstancedMesh as InstancedMesh9, LatheGeometry as LatheGeometry9, MathUtils as MathUtils9, Matrix4 as Matrix49, MeshBasicMaterial as MeshBasicMaterial9, MeshLambertMaterial as MeshLambertMaterial9, OctahedronGeometry as OctahedronGeometry9, Path as Path9, Quaternion as Quaternion9, Shape as Shape9, ShapeGeometry as ShapeGeometry9, ShapeUtils as ShapeUtils9, SphereGeometry as SphereGeometry9, TorusGeometry as TorusGeometry9, Vector2 as Vector29, Vector3 as Vector39 } from 'three';

export const shared={
  '../relief.js':{heightAt:heightAt0,summits:summits0},
  '../shaders.js':{G:G1},
  'bsd-landmarks.js':{at:at2,glaze:glaze2,local:local2,shrub:shrub2,sign:sign2,soft:soft2,trees:trees2},
  'bumn/kit.js':{grow:grow3,mass:mass3,rect:rect3,vec:vec3,walls:walls3,within:within3,wordmark:wordmark3},
  'district-plans.js':{footprints:footprints4},
  'human-rig-bat.js':{PROFILE_CHILD:PROFILE_CHILD5,PROFILE_ELDER:PROFILE_ELDER5,PROFILE_MUSICIAN:PROFILE_MUSICIAN5,PROFILE_PKL:PROFILE_PKL5,UPPER_CARRY_TRAY:UPPER_CARRY_TRAY5,UPPER_CHAT:UPPER_CHAT5,UPPER_HAIL_WAVE:UPPER_HAIL_WAVE5,UPPER_PHONE:UPPER_PHONE5,UPPER_WORK_GUARD:UPPER_WORK_GUARD5,deterministicSeedHash:deterministicSeedHash5},
  'kawasan/bogor.js':{circle:circle6,columns:columns6,embankment:embankment6,facet:facet6,hipped:hipped6,pitched:pitched6,raised:raised6,round:round6,row:row6,slab:slab6,spot:spot6,steps:steps6,wall:wall6},
  'roofs.js':{gable:gable7},
  'suramadu.js':{portals:portals8},
  'three':{BoxGeometry:BoxGeometry9,BufferGeometry:BufferGeometry9,CatmullRomCurve3:CatmullRomCurve39,Color:Color9,ConeGeometry:ConeGeometry9,CylinderGeometry:CylinderGeometry9,DodecahedronGeometry:DodecahedronGeometry9,DoubleSide:DoubleSide9,DynamicDrawUsage:DynamicDrawUsage9,Euler:Euler9,ExtrudeGeometry:ExtrudeGeometry9,Float32BufferAttribute:Float32BufferAttribute9,IcosahedronGeometry:IcosahedronGeometry9,InstancedMesh:InstancedMesh9,LatheGeometry:LatheGeometry9,MathUtils:MathUtils9,Matrix4:Matrix49,MeshBasicMaterial:MeshBasicMaterial9,MeshLambertMaterial:MeshLambertMaterial9,OctahedronGeometry:OctahedronGeometry9,Path:Path9,Quaternion:Quaternion9,Shape:Shape9,ShapeGeometry:ShapeGeometry9,ShapeUtils:ShapeUtils9,SphereGeometry:SphereGeometry9,TorusGeometry:TorusGeometry9,Vector2:Vector29,Vector3:Vector39}
};
