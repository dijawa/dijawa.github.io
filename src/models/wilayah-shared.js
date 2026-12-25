// Written by tools/build-models.mjs: what the landmarks of the regions borrow.
import { metres as metres0 } from './../arcade/stage.js';
import { heightAt as heightAt1, summits as summits1 } from './../relief.js';
import { G as G2 } from './../shaders.js';
import { airliner as airliner3 } from './airliners.js';
import { at as at4, glaze as glaze4, local as local4, shrub as shrub4, sign as sign4, soft as soft4, trees as trees4 } from './bsd-landmarks.js';
import { grow as grow5, mass as mass5, rect as rect5, vec as vec5, walls as walls5, within as within5, wordmark as wordmark5 } from './bumn/kit.js';
import { kit as kit6 } from './destinations.js';
import { footprints as footprints7 } from './district-plans.js';
import { PROFILE_CHILD as PROFILE_CHILD8, PROFILE_ELDER as PROFILE_ELDER8, PROFILE_MUSICIAN as PROFILE_MUSICIAN8, PROFILE_PKL as PROFILE_PKL8, UPPER_CARRY_TRAY as UPPER_CARRY_TRAY8, UPPER_CHAT as UPPER_CHAT8, UPPER_DINE as UPPER_DINE8, UPPER_HAIL_WAVE as UPPER_HAIL_WAVE8, UPPER_PHONE as UPPER_PHONE8, UPPER_WORK_GUARD as UPPER_WORK_GUARD8, deterministicSeedHash as deterministicSeedHash8 } from './human-rig-bat.js';
import { circle as circle9, columns as columns9, embankment as embankment9, facet as facet9, hipped as hipped9, pitched as pitched9, raised as raised9, round as round9, row as row9, slab as slab9, spot as spot9, steps as steps9, wall as wall9 } from './kawasan/bogor.js';
import { gable as gable10 } from './roofs.js';
import { portals as portals11 } from './suramadu.js';
import { Box3 as Box312, BoxGeometry as BoxGeometry12, BufferGeometry as BufferGeometry12, CatmullRomCurve3 as CatmullRomCurve312, Color as Color12, ConeGeometry as ConeGeometry12, CylinderGeometry as CylinderGeometry12, DodecahedronGeometry as DodecahedronGeometry12, DoubleSide as DoubleSide12, DynamicDrawUsage as DynamicDrawUsage12, Euler as Euler12, ExtrudeGeometry as ExtrudeGeometry12, Float32BufferAttribute as Float32BufferAttribute12, Group as Group12, IcosahedronGeometry as IcosahedronGeometry12, InstancedMesh as InstancedMesh12, LatheGeometry as LatheGeometry12, MathUtils as MathUtils12, Matrix4 as Matrix412, MeshBasicMaterial as MeshBasicMaterial12, MeshLambertMaterial as MeshLambertMaterial12, OctahedronGeometry as OctahedronGeometry12, Path as Path12, Quaternion as Quaternion12, Shape as Shape12, ShapeGeometry as ShapeGeometry12, ShapeUtils as ShapeUtils12, SphereGeometry as SphereGeometry12, TorusGeometry as TorusGeometry12, TubeGeometry as TubeGeometry12, Vector2 as Vector212, Vector3 as Vector312 } from 'three';
import { builder as builder13 } from './venues.js';

export const shared={
  '../arcade/stage.js':{metres:metres0},
  '../relief.js':{heightAt:heightAt1,summits:summits1},
  '../shaders.js':{G:G2},
  'airliners.js':{airliner:airliner3},
  'bsd-landmarks.js':{at:at4,glaze:glaze4,local:local4,shrub:shrub4,sign:sign4,soft:soft4,trees:trees4},
  'bumn/kit.js':{grow:grow5,mass:mass5,rect:rect5,vec:vec5,walls:walls5,within:within5,wordmark:wordmark5},
  'destinations.js':{kit:kit6},
  'district-plans.js':{footprints:footprints7},
  'human-rig-bat.js':{PROFILE_CHILD:PROFILE_CHILD8,PROFILE_ELDER:PROFILE_ELDER8,PROFILE_MUSICIAN:PROFILE_MUSICIAN8,PROFILE_PKL:PROFILE_PKL8,UPPER_CARRY_TRAY:UPPER_CARRY_TRAY8,UPPER_CHAT:UPPER_CHAT8,UPPER_DINE:UPPER_DINE8,UPPER_HAIL_WAVE:UPPER_HAIL_WAVE8,UPPER_PHONE:UPPER_PHONE8,UPPER_WORK_GUARD:UPPER_WORK_GUARD8,deterministicSeedHash:deterministicSeedHash8},
  'kawasan/bogor.js':{circle:circle9,columns:columns9,embankment:embankment9,facet:facet9,hipped:hipped9,pitched:pitched9,raised:raised9,round:round9,row:row9,slab:slab9,spot:spot9,steps:steps9,wall:wall9},
  'roofs.js':{gable:gable10},
  'suramadu.js':{portals:portals11},
  'three':{Box3:Box312,BoxGeometry:BoxGeometry12,BufferGeometry:BufferGeometry12,CatmullRomCurve3:CatmullRomCurve312,Color:Color12,ConeGeometry:ConeGeometry12,CylinderGeometry:CylinderGeometry12,DodecahedronGeometry:DodecahedronGeometry12,DoubleSide:DoubleSide12,DynamicDrawUsage:DynamicDrawUsage12,Euler:Euler12,ExtrudeGeometry:ExtrudeGeometry12,Float32BufferAttribute:Float32BufferAttribute12,Group:Group12,IcosahedronGeometry:IcosahedronGeometry12,InstancedMesh:InstancedMesh12,LatheGeometry:LatheGeometry12,MathUtils:MathUtils12,Matrix4:Matrix412,MeshBasicMaterial:MeshBasicMaterial12,MeshLambertMaterial:MeshLambertMaterial12,OctahedronGeometry:OctahedronGeometry12,Path:Path12,Quaternion:Quaternion12,Shape:Shape12,ShapeGeometry:ShapeGeometry12,ShapeUtils:ShapeUtils12,SphereGeometry:SphereGeometry12,TorusGeometry:TorusGeometry12,TubeGeometry:TubeGeometry12,Vector2:Vector212,Vector3:Vector312},
  'venues.js':{builder:builder13}
};
