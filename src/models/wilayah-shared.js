// Written by tools/build-models.mjs: what the landmarks of the regions borrow.
import { at as at0, glaze as glaze0, local as local0, shrub as shrub0, sign as sign0, soft as soft0, trees as trees0 } from './bsd-landmarks.js';
import { grow as grow1, mass as mass1, rect as rect1, vec as vec1, walls as walls1, within as within1, wordmark as wordmark1 } from './bumn/kit.js';
import { footprints as footprints2 } from './district-plans.js';
import { circle as circle3, columns as columns3, embankment as embankment3, facet as facet3, hipped as hipped3, pitched as pitched3, raised as raised3, round as round3, row as row3, slab as slab3, spot as spot3, steps as steps3, wall as wall3 } from './kawasan/bogor.js';
import { gable as gable4 } from './roofs.js';
import { portals as portals5 } from './suramadu.js';
import { BoxGeometry as BoxGeometry6, CatmullRomCurve3 as CatmullRomCurve36, Color as Color6, ConeGeometry as ConeGeometry6, CylinderGeometry as CylinderGeometry6, DodecahedronGeometry as DodecahedronGeometry6, ExtrudeGeometry as ExtrudeGeometry6, IcosahedronGeometry as IcosahedronGeometry6, LatheGeometry as LatheGeometry6, MathUtils as MathUtils6, OctahedronGeometry as OctahedronGeometry6, Path as Path6, Shape as Shape6, ShapeGeometry as ShapeGeometry6, ShapeUtils as ShapeUtils6, SphereGeometry as SphereGeometry6, TorusGeometry as TorusGeometry6, Vector2 as Vector26, Vector3 as Vector36 } from 'three';

export const shared={
  'bsd-landmarks.js':{at:at0,glaze:glaze0,local:local0,shrub:shrub0,sign:sign0,soft:soft0,trees:trees0},
  'bumn/kit.js':{grow:grow1,mass:mass1,rect:rect1,vec:vec1,walls:walls1,within:within1,wordmark:wordmark1},
  'district-plans.js':{footprints:footprints2},
  'kawasan/bogor.js':{circle:circle3,columns:columns3,embankment:embankment3,facet:facet3,hipped:hipped3,pitched:pitched3,raised:raised3,round:round3,row:row3,slab:slab3,spot:spot3,steps:steps3,wall:wall3},
  'roofs.js':{gable:gable4},
  'suramadu.js':{portals:portals5},
  'three':{BoxGeometry:BoxGeometry6,CatmullRomCurve3:CatmullRomCurve36,Color:Color6,ConeGeometry:ConeGeometry6,CylinderGeometry:CylinderGeometry6,DodecahedronGeometry:DodecahedronGeometry6,ExtrudeGeometry:ExtrudeGeometry6,IcosahedronGeometry:IcosahedronGeometry6,LatheGeometry:LatheGeometry6,MathUtils:MathUtils6,OctahedronGeometry:OctahedronGeometry6,Path:Path6,Shape:Shape6,ShapeGeometry:ShapeGeometry6,ShapeUtils:ShapeUtils6,SphereGeometry:SphereGeometry6,TorusGeometry:TorusGeometry6,Vector2:Vector26,Vector3:Vector36}
};
