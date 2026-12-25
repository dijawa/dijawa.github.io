// Written by tools/build-models.mjs: what the landmarks of the regions borrow.
import { metres as metres0 } from './../arcade/stage.js';
import { ll as ll1 } from './../jakpus.js';
import { heightAt as heightAt2, summits as summits2 } from './../relief.js';
import { G as G3 } from './../shaders.js';
import { airliner as airliner4 } from './airliners.js';
import { at as at5, glaze as glaze5, local as local5, shrub as shrub5, sign as sign5, soft as soft5, trees as trees5 } from './bsd-landmarks.js';
import { grow as grow6, mass as mass6, rect as rect6, vec as vec6, walls as walls6, within as within6, wordmark as wordmark6 } from './bumn/kit.js';
import { kit as kit7 } from './destinations.js';
import { footprints as footprints8 } from './district-plans.js';
import { PROFILE_CHILD as PROFILE_CHILD9, PROFILE_ELDER as PROFILE_ELDER9, PROFILE_MUSICIAN as PROFILE_MUSICIAN9, PROFILE_PKL as PROFILE_PKL9, UPPER_CARRY_TRAY as UPPER_CARRY_TRAY9, UPPER_CHAT as UPPER_CHAT9, UPPER_DINE as UPPER_DINE9, UPPER_HAIL_WAVE as UPPER_HAIL_WAVE9, UPPER_PHONE as UPPER_PHONE9, UPPER_WORK_GUARD as UPPER_WORK_GUARD9, deterministicSeedHash as deterministicSeedHash9 } from './human-rig-bat.js';
import { airfields as airfields10 } from './java-airfields.js';
import { circle as circle11, columns as columns11, embankment as embankment11, facet as facet11, hipped as hipped11, pitched as pitched11, raised as raised11, round as round11, row as row11, slab as slab11, spot as spot11, steps as steps11, wall as wall11 } from './kawasan/bogor.js';
import { gable as gable12 } from './roofs.js';
import { portals as portals13 } from './suramadu.js';
import { Box3 as Box314, BoxGeometry as BoxGeometry14, BufferGeometry as BufferGeometry14, CatmullRomCurve3 as CatmullRomCurve314, Color as Color14, ConeGeometry as ConeGeometry14, CylinderGeometry as CylinderGeometry14, DodecahedronGeometry as DodecahedronGeometry14, DoubleSide as DoubleSide14, DynamicDrawUsage as DynamicDrawUsage14, Euler as Euler14, ExtrudeGeometry as ExtrudeGeometry14, Float32BufferAttribute as Float32BufferAttribute14, Group as Group14, IcosahedronGeometry as IcosahedronGeometry14, InstancedMesh as InstancedMesh14, LatheGeometry as LatheGeometry14, MathUtils as MathUtils14, Matrix4 as Matrix414, MeshBasicMaterial as MeshBasicMaterial14, MeshLambertMaterial as MeshLambertMaterial14, MeshStandardMaterial as MeshStandardMaterial14, OctahedronGeometry as OctahedronGeometry14, Path as Path14, Quaternion as Quaternion14, Shape as Shape14, ShapeGeometry as ShapeGeometry14, ShapeUtils as ShapeUtils14, SphereGeometry as SphereGeometry14, TorusGeometry as TorusGeometry14, TubeGeometry as TubeGeometry14, Vector2 as Vector214, Vector3 as Vector314 } from 'three';
import { builder as builder15 } from './venues.js';

export const shared={
  '../arcade/stage.js':{metres:metres0},
  '../jakpus.js':{ll:ll1},
  '../relief.js':{heightAt:heightAt2,summits:summits2},
  '../shaders.js':{G:G3},
  'airliners.js':{airliner:airliner4},
  'bsd-landmarks.js':{at:at5,glaze:glaze5,local:local5,shrub:shrub5,sign:sign5,soft:soft5,trees:trees5},
  'bumn/kit.js':{grow:grow6,mass:mass6,rect:rect6,vec:vec6,walls:walls6,within:within6,wordmark:wordmark6},
  'destinations.js':{kit:kit7},
  'district-plans.js':{footprints:footprints8},
  'human-rig-bat.js':{PROFILE_CHILD:PROFILE_CHILD9,PROFILE_ELDER:PROFILE_ELDER9,PROFILE_MUSICIAN:PROFILE_MUSICIAN9,PROFILE_PKL:PROFILE_PKL9,UPPER_CARRY_TRAY:UPPER_CARRY_TRAY9,UPPER_CHAT:UPPER_CHAT9,UPPER_DINE:UPPER_DINE9,UPPER_HAIL_WAVE:UPPER_HAIL_WAVE9,UPPER_PHONE:UPPER_PHONE9,UPPER_WORK_GUARD:UPPER_WORK_GUARD9,deterministicSeedHash:deterministicSeedHash9},
  'java-airfields.js':{airfields:airfields10},
  'kawasan/bogor.js':{circle:circle11,columns:columns11,embankment:embankment11,facet:facet11,hipped:hipped11,pitched:pitched11,raised:raised11,round:round11,row:row11,slab:slab11,spot:spot11,steps:steps11,wall:wall11},
  'roofs.js':{gable:gable12},
  'suramadu.js':{portals:portals13},
  'three':{Box3:Box314,BoxGeometry:BoxGeometry14,BufferGeometry:BufferGeometry14,CatmullRomCurve3:CatmullRomCurve314,Color:Color14,ConeGeometry:ConeGeometry14,CylinderGeometry:CylinderGeometry14,DodecahedronGeometry:DodecahedronGeometry14,DoubleSide:DoubleSide14,DynamicDrawUsage:DynamicDrawUsage14,Euler:Euler14,ExtrudeGeometry:ExtrudeGeometry14,Float32BufferAttribute:Float32BufferAttribute14,Group:Group14,IcosahedronGeometry:IcosahedronGeometry14,InstancedMesh:InstancedMesh14,LatheGeometry:LatheGeometry14,MathUtils:MathUtils14,Matrix4:Matrix414,MeshBasicMaterial:MeshBasicMaterial14,MeshLambertMaterial:MeshLambertMaterial14,MeshStandardMaterial:MeshStandardMaterial14,OctahedronGeometry:OctahedronGeometry14,Path:Path14,Quaternion:Quaternion14,Shape:Shape14,ShapeGeometry:ShapeGeometry14,ShapeUtils:ShapeUtils14,SphereGeometry:SphereGeometry14,TorusGeometry:TorusGeometry14,TubeGeometry:TubeGeometry14,Vector2:Vector214,Vector3:Vector314},
  'venues.js':{builder:builder15}
};
