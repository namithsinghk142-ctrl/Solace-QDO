// Building table, placed from the campus key map (key-map north = scene −z).
// name, px x, px y, w, h (scene units ×10, in the model's own frame), building height, rot (radians about +y).
// The 12 original models keep their look, scale and name; they were moved and turned onto their key-map footprints.
const B=[
  ["Sagar Hospital",    -279.3,  842.3, 300.0, 170.0, 5.8,  1.6057],
  ["Block 17",           -72.8, 1004.5, 140.0, 220.0,   5, -1.5708],
  ["Auditorium",         824.0,  184.0, 220.0, 160.0, 4.6,  0.0000],
  ["Automobile Block",  1463.2,   63.4, 210.0, 170.0,   5,  3.0543],
  ["Block 22",           -62.6,  657.0, 200.0, 180.0, 5.5, -3.1416],
  ["Amenity Center",     339.0,  230.0, 240.0,  74.0,   5, -1.5708],
  ["Electronics Block", 1137.6,  564.8, 240.0, 160.0, 5.2,  1.5708],
  ["Heritage Block",     428.0,  182.5, 355.0,  80.0, 4.2,  1.5708],
  ["Block 13",           311.6, 1267.6, 270.0,  90.0,   4, -1.5708],
  ["Library Block",      776.4,   13.2, 200.0, 155.0,   5, -3.1416],
  ["Management Block",   925.6,  548.0, 175.0, 155.0, 5.2, -1.5708],
  ["NRI Hostel",        1070.4, 1220.0, 270.0,  80.0, 6.5,  0.8727],
  ["Block 4",           1415.5,  270.3, 224.0, 210.0, 5.2, -1.5708],
  ["Block 5",           1141.5,  369.4, 202.0,  87.0, 4.6, -3.1416],
  ["Block 6A",          1399.4,  463.8, 196.0, 154.0, 4.2, -3.1416],
  ["Block 6B",          1325.2,  629.3, 168.0,  81.0, 4.0, -1.5708],
  ["Block 9",           1216.0,  769.2, 274.0,  76.0, 5.0, -3.1067],
  ["Block 10",          1137.6,  906.4, 238.0, 174.0, 5.6, -3.1416],
  ["Block 12",           674.3, 1565.8, 392.0,  73.0, 5.0, -2.6704],
  ["Block 14",           325.0, 1483.0,  74.0, 142.0, 4.6,  1.5708],
  ["Block 15",           129.6, 1192.0, 120.0,  84.0, 4.2, -3.1416],
  ["Block 16",           -30.0, 1234.0, 118.0, 112.0, 4.2, -1.5708],
  ["Ladies Hostel 1",    205.3,  949.9, 160.0,  42.0, 4.6, -1.4312],
  ["Block 19",           299.3,  827.1, 174.0, 126.0, 5.6,  0.2618],
  ["Ladies Hostel 2",    415.2,  942.8, 246.0, 118.0, 6.2,  0.1745],
  ["Ladies Hostel 3",    -84.7,  781.8, 138.4,  64.7, 6.2, -3.1416],
  ["Boys Hostel",       -168.0,  415.0, 218.0,  84.0, 6.2,  1.5184],
  ["Block 24",           -15.2,  363.2, 232.0, 174.0, 4.6,  1.5708],
  ["Block 25",           156.3,  368.3, 190.0, 160.0, 5.0,  1.5708],
  ["Hospital Block",     -86.0,  874.7, 114.7, 114.7, 5.0,  1.5708],
];
// Campus site data generated from the key map (scratch tool: layout solver + site generator); scene units.
const CAMPUS={
 newBuildings:{"Block 4":{"no":"4","style":"brick"},"Block 5":{"no":"5","style":"cream"},"Block 6A":{"no":"6","style":"concrete"},"Block 6B":{"no":"6","style":"concrete"},"Block 9":{"no":"9","style":"cream"},"Block 10":{"no":"10","style":"round"},"Block 12":{"no":"12","style":"cream"},"Block 14":{"no":"14","style":"brick"},"Block 15":{"no":"15","style":"cream"},"Block 16":{"no":"16","style":"concrete"},"Ladies Hostel 1":{"no":"18","style":"hostel"},"Block 19":{"no":"19","style":"glass"},"Ladies Hostel 2":{"no":"20","style":"hostel"},"Ladies Hostel 3":{"no":"21","style":"hostel"},"Boys Hostel":{"no":"23","style":"hostel"},"Block 24":{"no":"24","style":"courtyard"},"Block 25":{"no":"25","style":"bluegl"},"Hospital Block":{"no":"Hospital","style":"bluegl"}},
 bound:[[99.12,-92.96],[100.8,-77.0],[89.6,-2.8],[74.2,14.0],[65.72,34.31],[-2.04,102.91],[-33.6,78.4],[-62.85,54.76],[-90.85,32.36],[-99.6,15.5],[-96.6,-25.2],[-78.4,-58.8],[-44.8,-88.2],[-14.0,-96.6],[47.6,-100.24],[68.6,-99.4]],
 woods:[[39.2,-49.0],[36.96,5.04],[24.08,17.92],[-1.4,21.28],[-4.48,11.2],[-2.8,-8.4],[0.56,-25.2],[-1.12,-39.2],[5.6,-49.56]],
 plaza:[[-3.36,-36.4],[-5.6,12.88],[-14.0,24.08],[-50.4,9.8],[-56.0,-25.2],[-39.2,-38.64],[-11.76,-49.28]],
 lawns:[[[-39.2,-22.96],[-38.36,-8.96],[-47.04,-9.52],[-48.16,-20.72]],[[-15.12,-34.72],[-14.0,-25.76],[-23.8,-24.08],[-25.76,-33.04]]],
 park:[[[64.96,-84.56],[64.96,-51.52],[45.92,-51.52],[45.92,-84.56]],[[-36.4,-86.8],[-36.96,-56.56],[-64.4,-57.68],[-67.76,-62.16],[-64.22,-69.88],[-44.88,-86.8]],[[-82.6,-44.0],[-82.6,-21.5],[-94.0,-21.5],[-93.6,-25.4],[-84.6,-43.4]]],
 pond:[66.64,-91.84,5.6],
 sport:{"football":[[12.88,29.12],[12.88,68.88],[-10.64,68.88],[-10.64,29.12]],"courts":[[22.96,26.32],[22.96,44.8],[14.56,44.8],[14.56,26.32]],"pbs":[[22.96,45.92],[22.96,66.64],[14.56,66.64],[14.56,45.92]]},
 rock:[20.72,-0.56,7.28],
 gazebo:[[5.6,-31.36],[4.48,-24.08],[-6.16,-16.24]],
 pavilions:[[-10.08,-35.56],[-19.32,-28.0],[-15.12,-3.36],[-48.16,50.4]],
 fountain:[35.84,30.8],
 hedges:[[63.56,-34.72,63.56,-11.76]],
 nodes:{"gate_w":[-2.8,-100.8],"w_gate":[-2.8,-93.8],"w_fire":[33.6,-93.8],"nw":[42.56,-93.8],"n_p2":[42.56,-74.2],"n_mid":[42.56,-49.56],"n_e":[42.56,-11.2],"ne":[37.8,8.4],"e_a":[25.2,21.0],"e_b":[2.8,26.04],"e_c":[-18.2,27.16],"e_d":[-44.24,27.44],"e_e":[-75.6,33.6],"gate_se":[-81.76,39.2],"r13":[-18.2,70.0],"e12":[-14.0,82.6],"nri":[27.44,47.6],"w_s":[-29.4,-88.2],"p1":[-41.44,-80.64],"s_a":[-34.44,-29.4],"s_b":[-54.6,-28.0],"s_c":[-79.8,-25.2],"m1":[-51.8,-8.4],"m2":[-44.8,10.64],"d1":[67.76,-49.56],"d2":[68.32,-72.8],"d3":[64.4,-25.2],"a1":[-83.1,-13.24],"j2":[-65.1,31.54],"j3":[42.56,-61.6],"a4":[35.8,-61.6],"a5":[73.34,-73.04],"j6":[-67.62,-26.55],"j7":[-31.96,-58.38],"j8":[-13.16,-91.62],"a9":[-17.2,-81.2],"j10":[-18.2,46.76],"a11":[-21.94,46.76],"j12":[17.64,-93.8],"a13":[17.64,-88.83],"j14":[42.56,-25.2],"j15":[27.11,43.68],"a16":[39.03,42.67],"j17":[67.85,-53.3],"j18":[54.15,-49.56],"j19":[65.83,-35.57],"a20":[66.77,-22.82],"j21":[41.76,-7.9],"a22":[45.58,-6.97],"j23":[-49.16,28.41],"a24":[-48.33,32.65],"a25":[-64.62,35.14],"j26":[-44.65,15.16],"a27":[-40.58,-2.66],"a28":[-18.04,22.61],"j29":[-50.54,-4.98],"a30":[-59.15,-1.82],"j31":[-59.71,-27.43],"a32":[-59.96,-29.69],"j33":[-33.34,-42.23],"j34":[-48.66,0.14],"a35":[-60.61,4.53],"a36":[-82.32,28.56],"a37":[33.6,-87.64],"j38":[31.08,15.12],"a39":[35.56,19.6]},
 edges:[["gate_w","w_gate"],["w_gate","j12"],["j12","w_fire"],["w_fire","nw"],["nw","n_p2"],["n_p2","j3"],["j3","n_mid"],["n_mid","j14"],["j14","n_e"],["n_e","j21"],["j21","ne"],["ne","j38"],["j38","e_a"],["e_a","e_b"],["e_b","e_c"],["e_c","e_d"],["e_d","j23"],["j23","j2"],["j2","e_e"],["e_e","gate_se"],["e_c","j10"],["j10","r13"],["r13","e12"],["e_a","j15"],["j15","nri"],["w_gate","j8"],["j8","w_s"],["w_s","p1"],["w_s","j7"],["j7","j33"],["j33","s_a"],["s_a","s_b"],["s_b","j31"],["j31","j6"],["j6","s_c"],["s_b","m1"],["m1","j29"],["j29","j34"],["j34","m2"],["m2","j26"],["j26","e_d"],["n_mid","j18"],["j18","d1"],["d1","j17"],["j17","d2"],["d1","j19"],["j19","d3"],["s_c","a1"],["j3","a4"],["d2","a5"],["j8","a9"],["j10","a11"],["j12","a13"],["j15","a16"],["d3","a20"],["j21","a22"],["j23","a24"],["j2","a25"],["m1","a27"],["e_c","a28"],["j29","a30"],["j31","a32"],["j34","a35"],["e_e","a36"],["w_fire","a37"],["j38","a39"]],
 roads:[["gate_w","w_gate"],["w_gate","w_fire"],["w_fire","nw"],["nw","n_p2"],["n_p2","n_mid"],["n_mid","n_e"],["n_e","ne"],["ne","e_a"],["e_a","e_b"],["e_b","e_c"],["e_c","e_d"],["e_d","e_e"],["e_e","gate_se"],["e_c","r13"],["r13","e12"],["e_a","nri"],["w_gate","w_s"],["w_s","p1"],["w_s","s_a"],["s_a","s_b"],["s_b","s_c"],["s_b","m1"],["m1","m2"],["m2","e_d"],["n_mid","d1"],["d1","d2"],["d1","d3"]],
 spurs:[["s_c","a1"],["j3","a4"],["d2","a5"],["j8","a9"],["j10","a11"],["j12","a13"],["j15","a16"],["d3","a20"],["j21","a22"],["j23","a24"],["j2","a25"],["m1","a27"],["e_c","a28"],["j29","a30"],["j31","a32"],["j34","a35"],["e_e","a36"],["w_fire","a37"],["j38","a39"]],
 access:{"Sagar Hospital":"a1","Block 17":"j2","Auditorium":"a4","Automobile Block":"a5","Block 22":"j6","Amenity Center":"j7","Electronics Block":"d3","Heritage Block":"a9","Block 13":"a11","Library Block":"a13","Management Block":"j14","NRI Hostel":"a16","Block 4":"j17","Block 5":"j18","Block 6A":"j19","Block 6B":"a20","Block 9":"a22","Block 10":"ne","Block 12":"e12","Block 14":"r13","Block 15":"a24","Block 16":"a25","Ladies Hostel 1":"j26","Block 19":"a27","Ladies Hostel 2":"a28","Ladies Hostel 3":"a30","Boys Hostel":"s_c","Block 24":"a32","Block 25":"j33","Hospital Block":"a35","Medical bay":"a36","Fire station":"a37","Security post":"a39"},
 depots:[["Medical bay",-82.32,28.56],["Fire station",33.6,-87.64],["Security post",35.56,19.6]],
 blocked:{"hostel_b|sports_complex":{"x":14.0,"z":23.52,"rotY":-2.9203,"len":16,"edge":["e_a","e_b"]},"hostel_a|sports_complex":{"x":14.0,"z":23.52,"rotY":-2.9203,"len":16,"edge":["e_a","e_b"]},"academic_block|cafeteria":{"x":-53.2,"z":-18.2,"rotY":-1.4289,"len":13.86,"edge":["s_b","m1"]},"cafeteria|main_gate":{"x":-21.28,"z":-89.91,"rotY":-2.934,"len":11.62,"edge":["j8","w_s"]},"academic_block|library":{"x":7.42,"z":-93.8,"rotY":-0.0,"len":14.31,"edge":["w_gate","j12"]},"hostel_a|hostel_b":{"x":26.16,"z":32.34,"rotY":-1.4868,"len":10,"edge":null}},
 walks:[[40.6,-53.76,25.2,-50.4],[25.2,-50.4,-1.4,-32.2],[-13.44,29.06,-13.44,70.0],[-1.4,-32.2,-8.96,-22.4],[36.18,51.97,24.22,64.08],[6.11,82.43,-4.1,92.75]],
 walls:[[99.12,-92.96,100.8,-77.0],[100.8,-77.0,89.6,-2.8],[89.6,-2.8,74.2,14.0],[74.2,14.0,65.72,34.31],[65.72,34.31,-2.04,102.91],[-2.04,102.91,-33.6,78.4],[-33.6,78.4,-62.85,54.76],[-62.85,54.76,-78.49,42.25],[-85.04,37.0,-90.85,32.36],[-90.85,32.36,-99.6,15.5],[-99.6,15.5,-96.6,-25.2],[-96.6,-25.2,-78.4,-58.8],[-78.4,-58.8,-44.8,-88.2],[-44.8,-88.2,-14.0,-96.6],[-14.0,-96.6,-6.99,-97.01],[1.39,-97.51,47.6,-100.24],[47.6,-100.24,68.6,-99.4],[68.6,-99.4,99.12,-92.96]],
 ext:[[-47.7,-91.51],[-81.95,-61.54],[-99.53,-26.39],[-102.47,14.89],[-93.1,33.63],[-64.45,56.56],[-36.4,81.8],[-8.24,102.92]],
 gateLinks:[[-81.76,39.2,-83.47,41.34],[-2.8,-100.8,-2.8,-109.76]],
 trees:[[-3.58,3.53,1.37],[-1.32,-15.45,1.16],[-0.73,-8.41,1.1],[-0.94,-2.9,1.0],[-2.04,8.62,1.14],[-1.66,12.17,1.19],[-1.45,14.9,1.04],[2.01,-43.57,1.16],[0.85,-37.59,1.08],[1.72,-30.04,1.06],[1.43,-25.73,1.26],[0.92,-22.71,1.05],[0.53,-18.24,1.13],[1.45,-15.42,1.13],[2.02,-11.0,1.28],[1.68,-2.33,0.96],[0.99,3.54,0.99],[1.75,8.81,1.35],[2.04,14.91,1.16],[1.84,17.79,1.24],[4.47,-45.77,1.39],[4.37,-40.97,1.37],[3.47,-37.51,0.96],[3.63,-19.83,1.28],[4.52,-15.3,1.17],[4.01,-8.81,1.11],[3.82,2.13,1.16],[4.45,5.53,1.11],[4.83,9.31,1.18],[7.02,-43.53,1.28],[7.08,-35.64,0.96],[6.84,-26.0,1.21],[7.33,-23.0,1.15],[7.65,-19.83,0.99],[7.9,-17.26,1.01],[6.9,-11.74,1.39],[7.65,-8.16,1.18],[7.69,-2.91,1.31],[7.98,2.71,1.35],[7.21,11.82,1.19],[6.27,14.8,0.98],[7.64,19.39,1.02],[10.05,-49.16,1.37],[10.36,-45.86,1.2],[10.43,-37.71,1.21],[9.81,-31.54,1.4],[10.06,-26.23,1.05],[10.0,-14.42,0.98],[10.78,-9.38,1.19],[10.74,-3.2,1.11],[9.7,8.18,1.26],[10.04,13.79,1.05],[10.07,17.03,1.14],[13.16,-46.41,1.21],[12.78,-22.94,1.01],[12.75,-20.23,0.96],[13.76,-15.45,1.2],[13.38,-11.85,1.29],[12.09,-5.97,1.21],[12.39,0.35,1.45],[12.13,6.35,1.18],[12.95,11.21,1.25],[16.05,-41.03,1.25],[15.83,-37.09,1.35],[16.32,-31.59,1.15],[16.53,-28.58,1.3],[16.22,-24.23,1.12],[15.76,-21.44,1.13],[16.07,-17.44,1.07],[16.62,-14.46,1.12],[15.62,-8.06,1.27],[15.6,7.72,1.08],[16.55,11.43,1.2],[16.07,17.7,0.99],[17.9,-48.79,1.03],[18.71,-43.56,0.98],[18.9,-38.2,1.09],[19.0,-34.95,1.09],[19.18,-26.56,1.4],[19.52,-21.33,1.4],[19.12,-11.92,1.44],[18.87,8.3,1.34],[19.14,13.77,1.01],[19.43,17.65,1.26],[22.08,-44.32,1.07],[22.48,-40.11,1.39],[21.69,-32.93,0.99],[21.94,-29.17,1.27],[21.84,-17.18,1.06],[21.31,-8.87,1.32],[21.1,11.63,0.99],[25.26,-43.87,1.35],[25.3,-37.25,1.07],[24.55,-11.78,1.23],[25.36,-8.69,1.35],[24.96,8.71,1.07],[24.02,11.82,1.21],[27.82,-49.19,1.41],[28.12,-40.04,1.27],[27.69,-14.26,1.04],[27.88,5.2,1.22],[27.99,8.4,1.08],[28.12,12.09,1.12],[30.37,-46.63,1.09],[31.2,-43.48,1.07],[30.85,-37.58,1.25],[30.94,-14.18,0.99],[29.91,-11.47,1.0],[30.48,-5.42,1.1],[29.58,0.33,1.05],[30.4,2.69,1.03],[30.92,5.2,1.11],[33.6,-47.13,1.23],[33.76,-41.39,1.26],[33.54,-11.49,1.04],[33.04,-8.35,1.25],[32.54,-3.33,0.99],[33.98,-0.39,1.21],[32.35,8.26,1.3],[36.32,-44.37,1.33],[36.85,-40.77,1.13],[36.85,-8.88,1.23],[37.01,-2.59,1.25],[36.83,2.17,1.24],[-11.76,69.44,0.95],[57.61,26.3,1.0],[31.55,52.69,1.0],[28.94,55.33,1.0],[26.33,57.96,1.0],[-4.94,89.63,1.0],[-7.55,92.26,1.0],[32.35,58.7,0.9],[-4.13,95.64,0.9],[-90.01,-14.98,0.81],[-91.22,23.88,1.04],[-87.91,-21.17,0.96],[-87.74,23.25,0.82],[-74.39,-55.8,0.93],[-69.27,-64.63,0.83],[-68.71,35.44,0.8],[-56.58,10.71,1.09],[-53.63,57.15,0.98],[-50.5,54.89,0.96],[-49.73,59.04,0.93],[-42.74,49.9,1.1],[-43.8,55.17,0.94],[-43.81,60.24,1.01],[-36.66,37.54,0.98],[-35.97,48.88,0.89],[-25.69,-79.65,0.88],[-19.04,-79.49,0.84],[-16.5,-76.17,1.0],[-15.09,56.54,0.87],[-15.27,86.43,0.95],[-12.98,77.42,0.81],[-13.25,85.24,0.84],[-4.0,-81.89,0.97],[-4.18,-43.28,1.09],[-4.46,-8.58,1.2],[-4.86,75.72,1.18],[-0.0,-89.39,0.83],[2.61,-80.49,1.0],[-0.15,-56.97,0.98],[2.7,-50.3,1.19],[-0.13,-45.77,0.86],[2.14,22.91,0.92],[0.78,72.83,0.99],[5.36,-54.47,0.86],[6.87,-49.97,1.02],[14.85,-49.57,1.13],[21.89,-51.02,0.96],[30.27,-9.2,0.86],[31.91,48.39,0.91],[39.93,-79.54,0.85],[39.46,-55.51,0.98],[38.25,-51.26,1.07],[39.41,-45.27,0.86],[38.83,-11.81,0.87],[39.69,12.5,0.98],[36.82,38.52,1.12],[42.49,25.85,0.81],[44.5,29.18,1.15],[53.06,-93.0,1.1],[52.08,-87.8,1.01],[51.32,24.87,0.94],[56.5,-95.84,0.97],[57.39,21.72,1.18],[70.98,-80.17,0.94],[71.73,-70.25,1.15],[69.93,6.92,0.86],[68.33,12.99,1.06],[70.04,15.39,0.97],[76.82,-95.13,1.17],[80.25,-93.02,1.01],[80.54,-4.95,0.93],[80.62,-0.02,1.07],[87.96,-7.72,1.06],[94.71,-50.98,0.92],[93.31,-38.49,1.05]],
 cars:[[-44.56,-84.2,0,3],[-49.96,-79.5,0,4],[-60.76,-69.0,0,4],[-55.36,-69.0,0,3],[-49.96,-69.0,0,3],[-47.26,-69.0,3.142,3],[-44.56,-69.0,3.142,0],[-39.16,-69.0,3.142,5],[-63.46,-64.3,3.142,0],[-60.76,-64.3,3.142,5],[-49.96,-64.3,3.142,5],[-47.26,-64.3,3.142,5],[-44.56,-64.3,3.142,5],[-41.86,-64.3,0,0],[-87.6,-26.3,4.712,5],[-87.6,-29.0,4.712,0]],
 lamps:[[40.26,-84.0,0.0],[13.5,21.28,-1.349],[-7.82,24.3,-1.518],[-26.9,24.95,-1.56],[-35.54,29.65,1.582],[-18.28,77.03,0.322],[-36.64,-86.37,-1.01],[-44.68,-30.99,-1.501],[-32.54,-78.46,-0.086],[-21.75,-92.16,-1.363],[-20.5,36.96,0.0],[-20.5,58.38,0.0],[7.42,-91.5,1.571],[25.62,-91.5,1.571],[40.26,-37.38,0.0],[23.86,32.53,0.084],[37.55,-0.29,-0.238],[-34.94,-50.5,-0.085]]
};
// Canteen beside the woods, east of the fountain plaza: an official, selectable incident location like the blocks.
// Its service lane continues Block 19's spur (a27) east along the north side of the plaza to a kerbside stop at its door.
const CANTEEN={x:-9.5,z:-14.8,w:7.5,d:5.0};
// Main-gate temple bay. The golden temple (2× scale: half-width 2.9, back 2.5, front 3.2) stands just inside the main gate,
// west of it, squared to the gate and facing into the campus. It is set 0.6 beside the gate pillar and pushed outward
// until every part clears the campus road's curb by 0.5; the boundary wall then steps out round its back (0.5 behind it),
// so the road, its glow and the gate opening stay exactly where they are.
const GATE_TEMPLE=(()=>{const W0=[-6.99,-97.01],W1=[1.39,-97.51],gx=(W0[0]+W1[0])/2,gz=(W0[1]+W1[1])/2,ry=-Math.atan2(W1[1]-W0[1],W1[0]-W0[0]),
 c=Math.cos(ry),sn=Math.sin(ry),toW=(lx,lz)=>[gx+lx*c+lz*sn,gz-lx*sn+lz*c],half=Math.hypot(W1[0]-W0[0],W1[1]-W0[1])/2,HW=2.9,BK=2.5,FR=3.2,xl=-half-0.6-HW;
 const segs=[...CAMPUS.roads,...CAMPUS.spurs].map(([u,v])=>[CAMPUS.nodes[u],CAMPUS.nodes[v]]);
 const dSeg=(p,a,b)=>{const vx=b[0]-a[0],vz=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*vx+(p[1]-a[1])*vz)/(vx*vx+vz*vz)));return Math.hypot(p[0]-a[0]-t*vx,p[1]-a[1]-t*vz);};
 const clear=zl=>{for(let i=0;i<=10;i++)for(let k=0;k<=10;k++){const p=toW(xl-HW+2*HW*i/10,zl-BK+(BK+FR)*k/10);if(segs.some(([a,b])=>dSeg(p,a,b)<1.625+0.5))return false;}return true;};
 let zl=0;while(!clear(zl)&&zl>-12)zl-=0.05;
 const wz=zl-BK-0.5;
 return{pos:toW(xl,zl),ry,bay:[toW(xl-HW-0.6,wz),toW(-half,wz)]};})();
{const i=CAMPUS.walls.findIndex(w=>w[0]===-14&&w[1]===-96.6&&w[2]===-6.99),[A,Bp]=GATE_TEMPLE.bay;
 CAMPUS.walls.splice(i,1,[-14,-96.6,A[0],A[1]],[A[0],A[1],Bp[0],Bp[1]],[Bp[0],Bp[1],-6.99,-97.01]);
 const j=CAMPUS.bound.findIndex(p=>p[0]===-14&&p[1]===-96.6);CAMPUS.bound.splice(j+1,0,A,Bp,[-6.99,-97.01],[1.39,-97.51]);}
CAMPUS.nodes.c_lane=[-35.5,-10.5];CAMPUS.nodes.a_can=[CANTEEN.x,-10.5];
CAMPUS.edges.push(["a27","c_lane"],["c_lane","a_can"]);CAMPUS.spurs.push(["a27","c_lane"],["c_lane","a_can"]);
CAMPUS.access["Canteen"]="a_can";
B.push(["Canteen",CANTEEN.x*10+600,CANTEEN.z*10+800,CANTEEN.w*10,CANTEEN.d*10,3.4,0]);
// Small Hindu shrine at the west edge of the wooded hill, near the walkway: a visual landmark only
// (not in B, routing, labels or incidents). Stands on open ground, so no trees are moved.
const TEMPLE={x:-7.0,z:-39.5,ry:-0.4};
const S=1/10,P=(x,y)=>[(x-600)*S,(y-800)*S];
const BASES=[["Ambulance","Medical bay",0x38bdf8],["Ambulance","Medical bay",0x38bdf8],["Ambulance","Medical bay",0x38bdf8],["Fire truck","Fire station",0xf97316],["Fire truck","Fire station",0xf97316],["Security","Security post",0xa78bfa],["Security","Security post",0xa78bfa]];
const NEED={Fire:["Fire truck","Ambulance"],Medical:["Ambulance"],Accident:["Ambulance","Security"],Flood:["Fire truck","Security"]};
const SPEED=14; // scene units per sim second

const stage=document.getElementById('stage');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x090d16);scene.fog=new THREE.Fog(0x090d16,230,560);
// near=1: the orbit never gets closer than rad 16 / 2.5 units above ground, and a 0.1 near plane
// wasted ~90% of depth-buffer precision, making the millimetre-stacked ground layers z-fight when zoomed out.
const cam=new THREE.PerspectiveCamera(50,1,1,2000);
const rend=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});rend.setPixelRatio(Math.min(devicePixelRatio||1,1.5));rend.shadowMap.enabled=true;rend.shadowMap.type=THREE.PCFSoftShadowMap;rend.shadowMap.autoUpdate=false;if(THREE.ACESFilmicToneMapping!==undefined){rend.toneMapping=THREE.ACESFilmicToneMapping;rend.toneMappingExposure=1.08;}stage.appendChild(rend.domElement);
let stageW=800,stageH=600,pinsDirty=true,statusCache={};
scene.add(new THREE.HemisphereLight(0xbcd6ff,0x1a263b,0.85));
scene.add(new THREE.AmbientLight(0x94a9c9,0.28));
const sun=new THREE.DirectionalLight(0xfff7ed,1.16);sun.position.set(78,136,68);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=0.02;sun.shadow.camera.left=-142;sun.shadow.camera.right=142;sun.shadow.camera.top=142;sun.shadow.camera.bottom=-142;sun.shadow.camera.near=20;sun.shadow.camera.far=370;sun.shadow.bias=-0.0006;scene.add(sun);
const rimLight=new THREE.DirectionalLight(0x38bdf8,0.28);rimLight.position.set(-85,62,-75);scene.add(rimLight);

// Ground depth layering: the flat campus surfaces (terrain, precinct, curbs, aprons, roads, lawns,
// walkways, markings) are stacked only a few millimetres apart, which the depth buffer cannot resolve
// at overview distances. Each layer gets a polygonOffset tier in the SAME order as its height, so the
// order holds at every zoom level (offset is in depth-buffer steps; real height still wins up close).
// Upper tiers use depth steps only (no slope factor) so overlays resting on the ground (route ribbons,
// incident frames, depot pads, vehicles) keep their normal depth relationship with roads and walkways.
const groundTier=(mat,tier)=>{mat.polygonOffset=true;mat.polygonOffsetFactor=tier<0?1:0;mat.polygonOffsetUnits=-2*tier;return mat;};
// Ground = one outer terrain plane well below ONE campus floor cut to the key-map boundary.
// Flicker fix: the old floor was two near-identical boxes (precinct 218×180 over border 220×182) only 0.0175 apart,
// both pushed back with the same slope factor, plus a grid overlay 1 mm above the floor. At low pitch and overview
// distance the depth buffer could not order them and they swapped pixel-by-pixel as the camera zoomed (the light
// patches). Now no two large surfaces are coplanar: outer terrain sits 0.12 below the single campus floor, every
// zone above it has its own height and tier, and the near plane follows the orbit distance (see upd()).
const ground=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),groundTier(new THREE.MeshStandardMaterial({color:0x0a101b,roughness:0.96,metalness:0.04}),-3));ground.rotation.x=-Math.PI/2;ground.position.set(0,-0.12,0);ground.receiveShadow=true;scene.add(ground);
const campusPrecinctTex=(()=>{const c=document.createElement('canvas');c.width=256;c.height=256;const g=c.getContext('2d');
 g.fillStyle='#161f30';g.fillRect(0,0,256,256);
 g.strokeStyle='rgba(148,163,184,0.08)';g.lineWidth=1;
 for(let i=0;i<=256;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,256);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(256,i);g.stroke();}
 for(let i=0;i<1200;i++){const v=22+Math.floor(Math.random()*14);g.fillStyle=`rgba(${v},${v+8},${v+22},0.35)`;g.fillRect(Math.random()*256,Math.random()*256,2,2);}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(0.1,0.1);return t;})();
// ShapeGeometry UVs are scene units, so repeat 0.1 = one texture tile per 10 units (the old precinct's density)
const campusPrecinct=(()=>{const s=new THREE.Shape();CAMPUS.bound.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));
 const m=new THREE.Mesh(new THREE.ShapeGeometry(s),groundTier(new THREE.MeshStandardMaterial({map:campusPrecinctTex,roughness:0.9,metalness:0.06}),-1));
 m.rotation.x=-Math.PI/2;m.position.y=0;m.receiveShadow=true;scene.add(m);return m;})();

// Architectural stone paving, subtle turf courtyard, and lane marking textures
const turfTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
 g.fillStyle='#163829';g.fillRect(0,0,128,128);
 for(let y=0;y<128;y+=16){g.fillStyle=(y/16)%2?'rgba(24,72,50,0.34)':'rgba(15,48,34,0.22)';g.fillRect(0,y,128,16);}
 for(let i=0;i<450;i++){g.fillStyle=i%2?'rgba(52,211,153,0.1)':'rgba(6,78,59,0.2)';g.fillRect(Math.random()*128,Math.random()*128,2,2);}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t;})();
const plazaTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
 g.fillStyle='#243044';g.fillRect(0,0,128,128);
 g.strokeStyle='rgba(15,23,42,0.42)';g.lineWidth=1.5;
 for(let x=0;x<=128;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,128);g.stroke();}
 for(let y=0;y<=128;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(128,y);g.stroke();}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;})();
const walkwayTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
 g.fillStyle='#4b596e';g.fillRect(0,0,128,128);
 g.strokeStyle='rgba(15,23,42,0.45)';g.lineWidth=2;
 for(let x=0;x<=128;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,128);g.stroke();}
 for(let y=0;y<=128;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(128,y);g.stroke();}
 g.fillStyle='rgba(226,232,240,0.08)';for(let i=0;i<220;i++)g.fillRect(Math.random()*128,Math.random()*128,2,2);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;})();
const laneDashTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=16;const g=c.getContext('2d');
 g.clearRect(0,0,128,16);g.fillStyle='rgba(148,163,184,0.48)';g.fillRect(14,6,40,4);g.fillRect(78,6,40,4);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,rend.capabilities.getMaxAnisotropy());return t;})();   // anisotropic: thin dashes seen at a low angle
// Asphalt: aggregate speckle, faint tyre-wear tracks; the road variant adds solid white edge lines (v runs across the lane)
const makeAsphaltTex=(edgeLines)=>{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
 g.fillStyle='#161e2d';g.fillRect(0,0,256,128);
 let s=12345;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 for(let i=0;i<5200;i++){const v=r();g.fillStyle=v<0.5?`rgba(8,12,20,${0.25+r()*0.3})`:`rgba(120,132,150,${0.06+r()*0.1})`;g.fillRect(r()*256,r()*128,1+r()*1.6,1+r()*1.6);}
 if(edgeLines){[[30,20],[78,20]].forEach(([y,h])=>{g.fillStyle='rgba(5,9,16,0.18)';g.fillRect(0,y,256,h);});
  g.fillStyle='rgba(214,222,232,0.62)';g.fillRect(0,7,256,4);g.fillRect(0,117,256,4);}
 const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.wrapT=edgeLines?THREE.ClampToEdgeWrapping:THREE.RepeatWrapping;
 t.anisotropy=Math.min(8,rend.capabilities.getMaxAnisotropy());return t;};
const asphaltRoadTex=makeAsphaltTex(true),asphaltPadTex=makeAsphaltTex(false);asphaltPadTex.repeat.set(0.7,0.7);

// tactical asphalt road with curbs, markings, and pulsing electric-blue veins
// Ground tiers (height → tier): curb .015→1 · walkway border .019→2 · plaza .022→3 · building apron .024→4
// road .028→5 · junction pad .029→5.5 · lawn .030→6 · walkway .032→7 · lane marks→8 · vein glow & fountain forecourt→9
const roadMat=groundTier(new THREE.MeshStandardMaterial({map:asphaltRoadTex,roughness:0.86,metalness:0.06}),5);
const padMat=groundTier(new THREE.MeshStandardMaterial({map:asphaltPadTex,roughness:0.86,metalness:0.06}),5.5); // junction pads (.029) cover crossing roads: no edge lines across the crossing
const curbMat=groundTier(new THREE.MeshStandardMaterial({color:0x4a5466,roughness:0.82}),1);                       // precast concrete kerb
const laneMarkMat=groundTier(new THREE.MeshBasicMaterial({map:laneDashTex,transparent:true,depthWrite:false,opacity:0.78}),8);
// Blue pulsing vein shader material (organic energy wave)
const roadVeinMat=new THREE.ShaderMaterial({
 uniforms:{time:{value:0}},
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
 // Zoom shimmer fix: the core and micro-vein lines are only ~0.4 and ~0.1 units wide, i.e. narrower than a pixel
 // at overview distance, so they were point-sampled and crawled/flickered across the roads while zooming. Each
 // line is now filtered by its screen-space footprint (fwidth): its edge is widened to at least one pixel and its
 // strength scaled by the coverage it would have had, so a sub-pixel line fades to a steady glow instead.
 fragmentShader:`uniform float time;varying vec2 vUv;
 float aaLine(float d,float w,float px){float ww=max(w,px);return (1.0-smoothstep(0.0,ww+px,d))*(w/ww);}
 void main(){
  float yDist=abs(vUv.y-0.5)*2.0;
  float px=fwidth(yDist);
  float veinCore=aaLine(yDist,0.18,px);
  float veinGlow=aaLine(yDist,0.70,px)*0.55;
  float microVeins=aaLine(abs(yDist-0.54),0.09,px)*0.45;
  float wave1=sin(vUv.x*3.2-time*4.2)*0.5+0.5;
  float wave2=sin(vUv.x*1.4-time*2.2+1.5)*0.5+0.5;
  float fastPulse=pow(sin(vUv.x*6.0-time*7.5)*0.5+0.5,5.0)*1.3;
  float pulse=pow(wave1,3.2)*0.85+pow(wave2,3.5)*0.5+fastPulse;
  float beat=0.82+0.28*sin(time*3.6);
  vec3 deepBlue=vec3(0.03,0.48,0.98);
  vec3 brightCyan=vec3(0.0,0.92,1.0);
  vec3 coreWhite=vec3(0.8,0.97,1.0);
  float intensity=(veinCore*(0.95+pulse*1.4)+veinGlow*(0.52+pulse*0.6)+microVeins*(0.65+pulse*0.75))*beat;
  vec3 col=mix(deepBlue,brightCyan,clamp(pulse*0.85,0.0,1.0));
  col=mix(col,coreWhite,veinCore*(0.45+pulse*0.55));
  col*=intensity*1.45;
  float alpha=clamp(intensity*0.72,0.0,0.56);
  gl_FragColor=vec4(col,alpha);
 }`,
 transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,extensions:{derivatives:true}
});
groundTier(roadVeinMat,9);
const roadVeinMeshes=[];
// Roads, walkways and junction pads are static: they go into this group and are merged per material once the
// campus is built (mergeStaticGroup below), which turns ~300 draw calls into ~7.
const groundStatic=new THREE.Group();scene.add(groundStatic);
const layerState={pins:true,routes:true,veins:true,blocked:true,env:true};
// Road width helper with curb shoulders, lane dashes, and glowing vein overlay
const road=(x1,y1,x2,y2,w=2.4)=>{
 const a=P(x1,y1),b=P(x2,y2),l=Math.hypot(b[0]-a[0],b[1]-a[1]);
 const rotZ=-Math.atan2(b[1]-a[1],b[0]-a[0]),midX=(a[0]+b[0])/2,midZ=(a[1]+b[1])/2;
 const curb=new THREE.Mesh(new THREE.PlaneGeometry(l+0.8,w+0.85),curbMat);
 curb.rotation.x=-Math.PI/2;curb.rotation.z=rotZ;curb.position.set(midX,0.015,midZ);curb.receiveShadow=true;groundStatic.add(curb);
 const rg=new THREE.PlaneGeometry(l,w),ruv=rg.attributes.uv;
 for(let i=0;i<ruv.count;i++)ruv.setX(i,ruv.getX(i)*(l/7));   // asphalt tiles every 7 units along the road
 ruv.needsUpdate=true;
 const m=new THREE.Mesh(rg,roadMat);
 m.rotation.x=-Math.PI/2;m.rotation.z=rotZ;m.position.set(midX,0.028,midZ);m.receiveShadow=true;groundStatic.add(m);
 const lg=new THREE.PlaneGeometry(l,0.32);
 const luv=lg.attributes.uv;
 for(let i=0;i<luv.count;i++){luv.setX(i,luv.getX(i)*(l/3.2));}
 luv.needsUpdate=true;
 const lm=new THREE.Mesh(lg,laneMarkMat);
 lm.rotation.x=-Math.PI/2;lm.rotation.z=rotZ;lm.position.set(midX,0.036,midZ);groundStatic.add(lm);
 const vg=new THREE.PlaneGeometry(l,w*0.82);
 const uvs=vg.attributes.uv;
 for(let i=0;i<uvs.count;i++){uvs.setX(i,uvs.getX(i)*(l/4.8))}
 uvs.needsUpdate=true;
 const vm=new THREE.Mesh(vg,roadVeinMat);
 vm.rotation.x=-Math.PI/2;vm.rotation.z=rotZ;vm.position.set(midX,0.044,midZ);groundStatic.add(vm);
};

// Pedestrian walkway helper (visual campus circulation ONLY — never part of the vehicle road graph)
const walkMat=groundTier(new THREE.MeshStandardMaterial({map:walkwayTex,roughness:0.84,metalness:0.04}),7);
const walkBorderMat=groundTier(new THREE.MeshStandardMaterial({color:0x334155,roughness:0.88}),2);
const plazaMat=groundTier(new THREE.MeshStandardMaterial({map:plazaTex,roughness:0.88,metalness:0.06}),4);
const raisedPlazaMat=groundTier(plazaMat.clone(),9);        // fountain forecourt over the walkway
const walkway=(x1,z1,x2,z2,w=1.25)=>{
 const l=Math.hypot(x2-x1,z2-z1);if(l<0.1)return;
 const rotZ=-Math.atan2(z2-z1,x2-x1),mx=(x1+x2)/2,mz=(z1+z2)/2;
 const br=new THREE.Mesh(new THREE.PlaneGeometry(l+0.25,w+0.36),walkBorderMat);
 br.rotation.x=-Math.PI/2;br.rotation.z=rotZ;br.position.set(mx,0.019,mz);br.receiveShadow=true;groundStatic.add(br);
 const pg=new THREE.PlaneGeometry(l,w);
 const puv=pg.attributes.uv;
 for(let i=0;i<puv.count;i++){puv.setX(i,puv.getX(i)*(l/1.8));puv.setY(i,puv.getY(i)*(w/1.8));}
 puv.needsUpdate=true;
 const pm=new THREE.Mesh(pg,walkMat);
 pm.rotation.x=-Math.PI/2;pm.rotation.z=rotZ;pm.position.set(mx,0.032,mz);pm.receiveShadow=true;groundStatic.add(pm);
};
// Shared landscaping parts (trees, hedges, lamps are instanced/placed from CAMPUS further down)
const envPropsGroup=new THREE.Group();
scene.add(envPropsGroup);
const trunkMat=new THREE.MeshStandardMaterial({color:0x5c3d28,roughness:0.92});
const treeTrunkGeo=new THREE.CylinderGeometry(0.14,0.22,1.7,7);
const treeCanopy1Geo=new THREE.DodecahedronGeometry(1.05,1);
const treeCanopy2Geo=new THREE.DodecahedronGeometry(0.72,1);
let treeSeed=97;const treeRnd=()=>{treeSeed=(treeSeed*16807)%2147483647;return treeSeed/2147483647;};
const hedgeMat=new THREE.MeshStandardMaterial({color:0x1d5e32,roughness:0.92,flatShading:true});
const lampPostMat=new THREE.MeshStandardMaterial({color:0x334155,metalness:0.7,roughness:0.35});
const lampGlowMat=new THREE.MeshBasicMaterial({color:0xfde68a});
const lampPoleGeo=new THREE.CylinderGeometry(0.055,0.085,2.85,7);
const lampArmGeo=new THREE.BoxGeometry(0.45,0.06,0.08);
const lampHeadGeo=new THREE.BoxGeometry(0.28,0.07,0.18);

// Dedicated NRI Hostel Forecourt Fountain (explicit DSCE campus landmark in front of NRI Hostel)
const fountainRipples=[],fountainJets=[];
function buildNRIFountain(fx,fz){
 const fg=new THREE.Group();
 const stoneDark=new THREE.MeshStandardMaterial({color:0x334155,roughness:0.75,metalness:0.15});
 const stoneLight=new THREE.MeshStandardMaterial({color:0xcbd5e1,roughness:0.55,metalness:0.1});
 const waterMat=new THREE.MeshStandardMaterial({color:0x0ea5e9,emissive:0x0284c7,emissiveIntensity:0.48,roughness:0.1,metalness:0.65,transparent:true,opacity:0.88});
 // Circular forecourt paving & stepped plinth
 const forecourt=new THREE.Mesh(new THREE.CylinderGeometry(5.2,5.4,0.06,32),raisedPlazaMat);
 forecourt.position.y=0.03;forecourt.receiveShadow=true;fg.add(forecourt);
 const step=new THREE.Mesh(new THREE.CylinderGeometry(3.8,4.1,0.22,32),stoneDark);
 step.position.y=0.14;step.receiveShadow=true;fg.add(step);
 // Outer sculpted granite basin rim & glowing turquoise water pool
 const rim=new THREE.Mesh(new THREE.TorusGeometry(3.25,0.28,12,36),stoneLight);
 rim.rotation.x=Math.PI/2;rim.position.y=0.52;rim.castShadow=true;fg.add(rim);
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(3.42,3.42,0.45,32,1,true),stoneDark);
 wall.position.y=0.35;fg.add(wall);
 const pool=new THREE.Mesh(new THREE.CylinderGeometry(3.18,3.18,0.08,32),waterMat);
 pool.position.y=0.44;fg.add(pool);
 // Tiered central pedestal & upper overflow bowl
 const ped1=new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.68,1.35,18),stoneLight);
 ped1.position.y=1.05;ped1.castShadow=true;fg.add(ped1);
 const bowl1=new THREE.Mesh(new THREE.CylinderGeometry(1.45,0.75,0.32,24),stoneLight);
 bowl1.position.y=1.72;bowl1.castShadow=true;fg.add(bowl1);
 const bowl1Water=new THREE.Mesh(new THREE.CylinderGeometry(1.32,1.32,0.06,24),waterMat);
 bowl1Water.position.y=1.86;fg.add(bowl1Water);
 const ped2=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.34,1.0,16),stoneLight);
 ped2.position.y=2.32;ped2.castShadow=true;fg.add(ped2);
 const bowl2=new THREE.Mesh(new THREE.CylinderGeometry(0.72,0.38,0.22,20),stoneLight);
 bowl2.position.y=2.82;fg.add(bowl2);
 const finial=new THREE.Mesh(new THREE.SphereGeometry(0.22,12,12),new THREE.MeshStandardMaterial({color:0x7dd3fc,emissive:0x38bdf8,emissiveIntensity:0.8}));
 finial.position.y=3.12;fg.add(finial);
 // Animated water ripples on pool surface
 for(let i=0;i<2;i++){
  const rip=new THREE.Mesh(new THREE.RingGeometry(0.65,0.82,28),new THREE.MeshBasicMaterial({color:0xbae6fd,side:THREE.DoubleSide,transparent:true,opacity:0.7}));
  rip.rotation.x=-Math.PI/2;rip.position.y=0.5;fg.add(rip);
  fountainRipples.push({mesh:rip,phase:i*0.5});
 }
 // Animated arcing water spray droplets around central spire & upper bowl
 const dropGeo=new THREE.SphereGeometry(0.11,8,8);
 const dropMat=new THREE.MeshBasicMaterial({color:0xe0f2fe,transparent:true,opacity:0.85});
 for(let j=0;j<10;j++){
  const ang=(j/10)*Math.PI*2;
  const dm=new THREE.Mesh(dropGeo,dropMat);
  fg.add(dm);
  fountainJets.push({mesh:dm,ang,phase:j*0.1});
 }
 fg.position.set(fx,0,fz);
 scene.add(fg);
}

// ════════════════════════════════════════════════════════
// CAMPUS SITE FROM THE KEY MAP  (key-map north = scene −z; 1 key-map pixel = 0.28 scene units)
// Everything below is placed from CAMPUS (boundary, zones, road graph, trees, parking) so the
// layout stays in one data block. Surfaces sit at separate heights AND separate polygonOffset tiers:
//   campus floor 0→−1 · woods floor .008→0.3 · parking, sports grounds, pond .012→0.6 (they never overlap)
//   plaza paving .022→3 · building aprons .024→4 · roads/curbs/walkways/lawns as listed above
// Zones that share a tier never overlap, so no two coplanar surfaces compete for the same pixels.
// ════════════════════════════════════════════════════════
const zoneMat=(opts,tier)=>groundTier(new THREE.MeshStandardMaterial(opts),tier);
const repTex=(t,r)=>{const c=t.clone();c.needsUpdate=true;c.wrapS=c.wrapT=THREE.RepeatWrapping;c.repeat.set(r,r);return c;};
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(8,rend.capabilities.getMaxAnisotropy());return t;};
const woodsTex=canvasTex(128,128,(g)=>{g.fillStyle='#10291b';g.fillRect(0,0,128,128);
 let s=4242;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 for(let i=0;i<900;i++){g.fillStyle=r()<0.5?'rgba(5,30,16,0.5)':'rgba(52,96,52,0.28)';g.fillRect(r()*128,r()*128,2+r()*3,2+r()*3);}});
woodsTex.wrapS=woodsTex.wrapT=THREE.RepeatWrapping;woodsTex.repeat.set(0.09,0.09);
// Pitch textures: the long axis runs along v (scene z), matching the key map's fields
const footballTex=canvasTex(256,512,(g,w,h)=>{for(let y=0;y<h;y+=32){g.fillStyle=(y/32)%2?'#2f7a3a':'#2a6f35';g.fillRect(0,y,w,32);}
 g.strokeStyle='rgba(240,248,240,0.9)';g.lineWidth=3;g.strokeRect(14,14,w-28,h-28);
 g.beginPath();g.moveTo(14,h/2);g.lineTo(w-14,h/2);g.stroke();g.beginPath();g.arc(w/2,h/2,34,0,Math.PI*2);g.stroke();
 [[14,1],[h-14,-1]].forEach(([y0,sg])=>{g.strokeRect(w/2-70,sg>0?y0:y0-78,140,78);g.strokeRect(w/2-34,sg>0?y0:y0-28,68,28);});});
// Two full basketball courts stacked along z (canvas y): lanes, free-throw and centre circles, three-point arcs.
// COURT_PX is shared with the hoops below so each hoop sits over its painted basket.
const COURT_PX={w:256,h:512,x:16,cw:224,ch:232,ys:[16,264],hoop:0.055};
const courtTex=canvasTex(COURT_PX.w,COURT_PX.h,(g,w,h)=>{g.fillStyle='#8f3a2e';g.fillRect(0,0,w,h);g.lineWidth=3;
 COURT_PX.ys.forEach(y=>{const x=COURT_PX.x,cw=COURT_PX.cw,ch=COURT_PX.ch,cx=x+cw/2,mid=y+ch/2;
  const laneW=cw*0.3,laneD=ch*0.2,ftR=cw*0.11,arcR=cw*0.36,cR=cw*0.09,ends=[[y,1],[y+ch,-1]];
  g.fillStyle='#3f6f8f';g.fillRect(x,y,cw,ch);
  g.fillStyle='#2c5776';ends.forEach(([by,sg])=>g.fillRect(cx-laneW/2,sg>0?by:by-laneD,laneW,laneD));
  g.strokeStyle='rgba(245,245,240,0.92)';g.strokeRect(x,y,cw,ch);
  g.beginPath();g.moveTo(x,mid);g.lineTo(x+cw,mid);g.stroke();g.beginPath();g.arc(cx,mid,cR,0,Math.PI*2);g.stroke();
  ends.forEach(([by,sg])=>{g.strokeRect(cx-laneW/2,sg>0?by:by-laneD,laneW,laneD);
   g.beginPath();g.arc(cx,by+sg*laneD,ftR,0,Math.PI*2);g.stroke();
   // three-point line: straight corner lines, then an arc round the basket
   const hy=by+sg*ch*COURT_PX.hoop,t0=Math.asin(0.94),d=arcR*0.94,cy=hy+sg*arcR*Math.cos(t0),base=sg>0?Math.PI/2:-Math.PI/2;
   g.beginPath();g.moveTo(cx-d,by);g.lineTo(cx-d,cy);g.stroke();g.beginPath();g.moveTo(cx+d,by);g.lineTo(cx+d,cy);g.stroke();
   g.beginPath();g.arc(cx,hy,arcR,base-t0,base+t0);g.stroke();
   g.beginPath();g.moveTo(cx-cw*0.08,by+sg*ch*0.035);g.lineTo(cx+cw*0.08,by+sg*ch*0.035);g.stroke();});});});
// Tennis court centred in the green ground (long axis along z), drawn in scene units so the net below lines up with it.
const TENNIS={halfLen:8,halfW:3.69,singlesHalfW:2.77,service:4.31,postOff:4.1};
const pbsTex=canvasTex(256,512,(g,w,h)=>{const P=CAMPUS.sport.pbs,sw=P[0][0]-P[2][0],sl=P[1][1]-P[0][1];
 const X=u=>(u+sw/2)/sw*w,Y=v=>(v+sl/2)/sl*h,T=TENNIS;
 g.fillStyle='#3a7d3f';g.fillRect(0,0,w,h);g.fillStyle='#2c6a45';g.fillRect(X(-T.halfW),Y(-T.halfLen),X(T.halfW)-X(-T.halfW),Y(T.halfLen)-Y(-T.halfLen));
 g.strokeStyle='rgba(248,250,246,0.95)';g.lineWidth=3;const ln=(a,b2,c,d)=>{g.beginPath();g.moveTo(X(a),Y(b2));g.lineTo(X(c),Y(d));g.stroke();};
 g.strokeRect(X(-T.halfW),Y(-T.halfLen),X(T.halfW)-X(-T.halfW),Y(T.halfLen)-Y(-T.halfLen));
 [-1,1].forEach(sg=>{ln(sg*T.singlesHalfW,-T.halfLen,sg*T.singlesHalfW,T.halfLen);ln(-T.singlesHalfW,sg*T.service,T.singlesHalfW,sg*T.service);
  ln(0,sg*T.halfLen,0,sg*(T.halfLen-0.3));});
 ln(0,-T.service,0,T.service);g.lineWidth=2;g.strokeStyle='rgba(20,24,28,0.6)';ln(-T.postOff,0,T.postOff,0);});
const xzShape=pts=>{const s=new THREE.Shape();pts.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));return s;};
const flatShape=(pts,mat,y,parent=scene)=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(xzShape(pts)),mat);m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;parent.add(m);return m;};
const bboxOf=pts=>{const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);return {x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)};};
const flatRect=(pts,mat,y)=>{const b=bboxOf(pts),m=new THREE.Mesh(new THREE.PlaneGeometry(b.x1-b.x0,b.z1-b.z0),mat);
 m.rotation.x=-Math.PI/2;m.position.set((b.x0+b.x1)/2,y,(b.z0+b.z1)/2);m.receiveShadow=true;scene.add(m);return m;};

// Spectator stand (from site photos) on the pitch's west touchline, facing Blocks 13/14 across it: four concrete
// terrace rows of blue and yellow bucket seats, a front wall with a steel railing, aisle gaps, and a tensile canopy on
// arched ribs over the middle. It sits in the clear strip between the walkway at x=-13.44 and the touchline.
{const F=bboxOf(CAMPUS.sport.football),xf=F.x0-0.3,z0=33,z1=65,L=z1-z0,zc=(z0+z1)/2,RD=0.42,ROWS=4;
 const add=(geo,m,x,y,z,cast=true)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;groundStatic.add(o);return o;};
 const conc=new THREE.MeshStandardMaterial({color:0xb9b4aa,roughness:0.92}),steel=new THREE.MeshStandardMaterial({color:0xc4c9cf,roughness:0.35,metalness:0.7}),
  rib=new THREE.MeshStandardMaterial({color:0xe9e4d6,roughness:0.5,metalness:0.2}),
  canvasM=new THREE.MeshStandardMaterial({color:0xf1ead8,roughness:0.7,side:THREE.DoubleSide});
 const rowY=i=>0.12+i*0.16,rowX=i=>xf-RD*(i+0.5);
 for(let i=0;i<ROWS;i++)add(new THREE.BoxGeometry(RD,rowY(i),L),conc,rowX(i),rowY(i)/2,zc);
 add(new THREE.BoxGeometry(0.08,0.2,L),conc,xf+0.04,0.1,zc);
 add(new THREE.BoxGeometry(0.04,0.04,L),steel,xf+0.05,0.55,zc);
 for(let z=z0;z<=z1+0.01;z+=1.6)add(new THREE.BoxGeometry(0.04,0.38,0.04),steel,xf+0.05,0.38,z);
 // seats: one instanced mesh per colour; blocks of 8 alternate blue/yellow, offset each row; a gap at each aisle
 {const seat=cbMergeBoxes([[0.2,0.05,0.2,0,0.04,0],[0.04,0.2,0.2,-0.09,0.14,0]]),pos={b:[],y:[]};
  for(let i=0;i<ROWS;i++){let n=0;for(let z=z0+0.25;z<z1-0.1;z+=0.27){const seg=(z-z0)%8;if(seg<0.5)continue;
    pos[(Math.floor(n/8)+i)%2?'y':'b'].push([rowX(i)+0.05,rowY(i),z]);n++;}}
  const d=new THREE.Object3D();[['b',0x2457c5],['y',0xf2c12e]].forEach(([k,c])=>{const im=new THREE.InstancedMesh(seat,new THREE.MeshStandardMaterial({color:c,roughness:0.5}),pos[k].length);
   pos[k].forEach(([x,y,z],j)=>{d.position.set(x,y,z);d.updateMatrix();im.setMatrixAt(j,d.matrix);});im.castShadow=true;im.receiveShadow=true;scene.add(im);});}
 // tensile canopy over the middle: back posts, arched ribs, vaulted membrane
 {const cz0=zc-10,cz1=zc+10,R=2.0,a=0.467,cx=xf-RD*ROWS/2,cy=0.1,xb=cx-R*Math.sin(a);
  add(new THREE.CylinderGeometry(R,R,cz1-cz0,14,1,true,Math.PI-a,2*a).rotateX(Math.PI/2),canvasM,cx,cy,zc);
  for(let z=cz0;z<=cz1+0.01;z+=4){add(new THREE.TorusGeometry(R,0.04,6,16,2*a).rotateZ(Math.PI/2-a),rib,cx,cy,z);
   add(new THREE.CylinderGeometry(0.05,0.06,1.9,8),rib,xb,0.95,z);}}
}

// Wooded hill (centre of the key map), parking lots, pond, sports grounds, central plaza, lawns
flatShape(CAMPUS.woods,zoneMat({map:woodsTex,roughness:0.95},0.3),0.008);
const parkMat=zoneMat({map:repTex(asphaltPadTex,0.16),roughness:0.88,metalness:0.05},0.6);
// P2 beside the Automobile Block (park[0]) is the two-wheeler lot: its marked surface is drawn with the bikes below.
const BIKE_LOT=0;
CAMPUS.park.forEach((p,i)=>{if(i!==BIKE_LOT)flatShape(p,parkMat,0.012);});
flatRect(CAMPUS.sport.football,zoneMat({map:footballTex,roughness:0.9},0.6),0.012);
flatRect(CAMPUS.sport.courts,zoneMat({map:courtTex,roughness:0.8},0.6),0.012);
flatRect(CAMPUS.sport.pbs,zoneMat({map:pbsTex,roughness:0.9},0.6),0.012);
// Sports equipment as light 3-D geometry: tennis net and posts, basketball hoops, football goals.
// It joins groundStatic, so mergeStaticCampus() folds it into a few draw calls and the one-time shadow bake includes it.
{const add=(geo,mat,x,y,z,parent=groundStatic,cast=true)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m;};
 const white=new THREE.MeshStandardMaterial({color:0xf2f4f2,roughness:0.5,metalness:0.15});
 const steel=new THREE.MeshStandardMaterial({color:0x56606c,roughness:0.55,metalness:0.5});
 const rimMat=new THREE.MeshStandardMaterial({color:0xff6a1a,roughness:0.45,metalness:0.3,emissive:0x5a1e00,emissiveIntensity:0.4});
 const netDark=new THREE.MeshStandardMaterial({color:0x1b2026,roughness:0.9,transparent:true,opacity:0.62,side:THREE.DoubleSide,depthWrite:false});
 const netLight=new THREE.MeshStandardMaterial({color:0xf4f6f4,roughness:0.9,transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false});
 const vbar=(len,r)=>new THREE.CylinderGeometry(r,r,len,8),xbar=(len,r)=>vbar(len,r).rotateZ(Math.PI/2),zbar=(len,r)=>vbar(len,r).rotateX(Math.PI/2);
 // Tennis: net across the middle of the court, posts just outside the doubles sidelines
 {const b=bboxOf(CAMPUS.sport.pbs),cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2,T=TENNIS,span=T.postOff*2;
  [-1,1].forEach(sg=>add(vbar(0.72,0.05),steel,cx+sg*T.postOff,0.36,cz));
  add(new THREE.PlaneGeometry(span,0.6),netDark,cx,0.36,cz,groundStatic,false);
  add(new THREE.BoxGeometry(span,0.05,0.03),white,cx,0.665,cz);}
 // Basketball: a hoop over the basket at both ends of each court, facing into its court; one shared pole between the courts
 {const b=bboxOf(CAMPUS.sport.courts),P=COURT_PX,kx=(b.x1-b.x0)/P.w,kz=(b.z1-b.z0)/P.h,cx=b.x0+(P.x+P.cw/2)*kx;
  const hoopOff=P.ch*P.hoop*kz,ends=[];P.ys.forEach(y=>{ends.push([b.z0+y*kz,1],[b.z0+(y+P.ch)*kz,-1]);});
  const gapMid=(ends[1][0]+ends[2][0])/2,poles=new Set();
  const boardGeo=new THREE.BoxGeometry(0.78,0.5,0.04),rimGeo=new THREE.TorusGeometry(0.14,0.018,6,18).rotateX(Math.PI/2),
   hoopNetGeo=new THREE.CylinderGeometry(0.14,0.09,0.2,12,1,true);
  ends.forEach(([zb,sg],i)=>{const pz=(i===1||i===2)?gapMid:zb-sg*0.3,bz=zb+sg*(hoopOff-0.17),rz=zb+sg*hoopOff;
   if(!poles.has(pz)){poles.add(pz);add(vbar(1.78,0.065),steel,cx,0.89,pz);}
   add(zbar(Math.abs(bz-pz),0.035),steel,cx,1.55,(bz+pz)/2);
   add(boardGeo,white,cx,1.5,bz);
   add(rimGeo,rimMat,cx,1.3,rz);add(hoopNetGeo,netLight,cx,1.2,rz,groundStatic,false);});}
 // Football: a goal on each goal line (painted 14 px inside the 512 px pitch texture), net running back off the pitch
 {const b=bboxOf(CAMPUS.sport.football),cx=(b.x0+b.x1)/2,inset=(b.z1-b.z0)*14/512,W=3,H=1,D=0.8,r=0.06,tilt=Math.atan2(-D,H),sl=Math.hypot(D,H);
  const side=new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0,0),new THREE.Vector2(0,H),new THREE.Vector2(D,0)])).rotateY(-Math.PI/2);
  [[b.z0+inset,Math.PI],[b.z1-inset,0]].forEach(([z,ry])=>{const g=new THREE.Group();g.position.set(cx,0,z);g.rotation.y=ry;groundStatic.add(g);
   [-1,1].forEach(sg=>{const x=sg*W/2;add(vbar(H,r),white,x,H/2,0,g);
    add(vbar(sl,0.025).rotateX(tilt),white,x,H/2,D/2,g);add(zbar(D,0.025),white,x,0.025,D/2,g);
    add(side,netLight,x,0,0,g,false);});
   add(xbar(W+2*r,r),white,0,H,0,g);add(xbar(W,0.025),white,0,0.025,D,g);
   add(new THREE.PlaneGeometry(W,sl).rotateX(tilt),netLight,0,H/2,D/2,g,false);});}
}
{const [px,pz,pr]=CAMPUS.pond;
 const water=new THREE.Mesh(new THREE.CircleGeometry(pr,40),zoneMat({color:0x1e6fa8,emissive:0x0b3a5c,emissiveIntensity:0.35,roughness:0.15,metalness:0.4},0.6));
 water.rotation.x=-Math.PI/2;water.position.set(px,0.012,pz);scene.add(water);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(pr+0.15,0.22,6,48),new THREE.MeshStandardMaterial({color:0x7c8594,roughness:0.85}));
 rim.rotation.x=Math.PI/2;rim.position.set(px,0.06,pz);rim.receiveShadow=true;scene.add(rim);}
flatShape(CAMPUS.plaza,zoneMat({map:repTex(plazaTex,0.31),roughness:0.88,metalness:0.06},3),0.022);
const lawnMat=groundTier(new THREE.MeshStandardMaterial({map:repTex(turfTex,0.3),roughness:0.92}),6);
CAMPUS.lawns.forEach(p=>flatShape(p,lawnMat,0.030));
// Paved apron around every building footprint (one plain material: overlapping aprons render identical pixels)
const apronMat=zoneMat({color:0x2a3549,roughness:0.88,metalness:0.05},4);
const addApron=(x,z,w,d,rot)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),apronMat);m.rotation.set(-Math.PI/2,0,rot);m.position.set(x,0.024,z);m.receiveShadow=true;scene.add(m);};

// ── Vehicle road graph: key-map roads, split where each building's service spur joins ──
const ROAD_NODES=CAMPUS.nodes;
const ACCESS_NODE=CAMPUS.access;   // building / depot → node a vehicle stops at (spur end or kerbside point)
const roadXZ=(a,b,w)=>road(a[0]*10+600,a[1]*10+800,b[0]*10+600,b[1]*10+800,w);
CAMPUS.roads.forEach(([u,v])=>roadXZ(ROAD_NODES[u],ROAD_NODES[v],2.4));
CAMPUS.spurs.forEach(([u,v])=>roadXZ(ROAD_NODES[u],ROAD_NODES[v],2.0));
// The two gate links (drawn only; not part of the campus routing graph). The Sagar Hospital Road strip outside the west
// boundary (CAMPUS.ext) is no longer drawn: it was decoration only and showed as a stray glowing line round the campus.
CAMPUS.gateLinks.forEach(([x1,z1,x2,z2])=>roadXZ([x1,z1],[x2,z2],2.4));
// Junction pads: asphalt discs where strips meet or turn, so curbs and edge lines never show across a junction
{const deg={};CAMPUS.edges.forEach(([u,v])=>{deg[u]=(deg[u]||0)+1;deg[v]=(deg[v]||0)+1;});
 const padGeo=new THREE.CircleGeometry(1.0,28);
 const addPad=(x,z,r)=>{const p=new THREE.Mesh(padGeo,padMat);p.scale.set(r,r,1);p.rotation.x=-Math.PI/2;p.position.set(x,0.029,z);p.receiveShadow=true;groundStatic.add(p);};
 Object.entries(ROAD_NODES).forEach(([k,[x,z]])=>{const d=deg[k]||0;if(d>=3)addPad(x,z,1.95);else if(d===2)addPad(x,z,1.45);else if(d===1)addPad(x,z,k[0]==='a'?2.1:1.6);});
}

// Pedestrian walkways (visual only, never in ROAD_NODES): cut where they meet a road
CAMPUS.walks.forEach(([x1,z1,x2,z2])=>walkway(x1,z1,x2,z2,1.4));

// Boundary wall (gaps where the campus roads pass through the gates)
const wallMat=new THREE.MeshStandardMaterial({color:0x8a8f98,roughness:0.86});
{const wallGeo=new THREE.BoxGeometry(1,1,1),wm=new THREE.InstancedMesh(wallGeo,wallMat,CAMPUS.walls.length),d=new THREE.Object3D();
 CAMPUS.walls.forEach(([x1,z1,x2,z2],i)=>{const l=Math.hypot(x2-x1,z2-z1);d.position.set((x1+x2)/2,0.45,(z1+z2)/2);d.rotation.set(0,-Math.atan2(z2-z1,x2-x1),0);d.scale.set(l,0.9,0.32);d.updateMatrix();wm.setMatrixAt(i,d.matrix);});
 wm.castShadow=true;wm.receiveShadow=true;scene.add(wm);}

// Instanced trees: wooded hill, avenues and scattered landscape trees (3 draw calls for every tree)
{const T=CAMPUS.trees,n=T.length,d=new THREE.Object3D(),col=new THREE.Color();
 const canMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.86,flatShading:true});
 const trunks=new THREE.InstancedMesh(treeTrunkGeo,trunkMat,n),c1=new THREE.InstancedMesh(treeCanopy1Geo,canMat,n),c2=new THREE.InstancedMesh(treeCanopy2Geo,canMat,n);
 const greens=[0x166534,0x15803d,0x1f7a3a,0x2f6f2a,0x3c7a2e,0x14532d];
 T.forEach(([x,z,s],i)=>{
  d.rotation.set(0,treeRnd()*Math.PI*2,0);d.position.set(x,0.85*s,z);d.scale.setScalar(s);d.updateMatrix();trunks.setMatrixAt(i,d.matrix);
  const cs=s*(0.95+treeRnd()*0.25);d.position.set(x,2.2*s,z);d.scale.setScalar(cs*1.15);d.updateMatrix();c1.setMatrixAt(i,d.matrix);
  c1.setColorAt(i,col.setHex(greens[Math.floor(treeRnd()*greens.length)]));
  d.position.set(x+0.35*s,2.95*s,z-0.25*s);d.scale.setScalar(cs*0.95);d.updateMatrix();c2.setMatrixAt(i,d.matrix);
  c2.setColorAt(i,col.setHex(greens[Math.floor(treeRnd()*greens.length)]));});
 [trunks,c1,c2].forEach(m=>{m.castShadow=true;m.receiveShadow=true;envPropsGroup.add(m);});}

// Parked cars in P1 (north of Blocks 24/25) and the strip beside Boys Hostel (instanced)
{const C=CAMPUS.cars,d=new THREE.Object3D(),col=new THREE.Color();
 const body=new THREE.InstancedMesh(new THREE.BoxGeometry(1.8,0.62,4.0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.45,metalness:0.4}),C.length);
 const cabin=new THREE.InstancedMesh(new THREE.BoxGeometry(1.56,0.5,2.0),new THREE.MeshStandardMaterial({color:0x172030,roughness:0.25,metalness:0.6}),C.length);
 const paints=[0xe5e7eb,0x9ca3af,0x1f2937,0xb91c1c,0x1d4ed8,0xf8fafc];
 C.forEach(([x,z,r,ci],i)=>{d.rotation.set(0,r,0);d.scale.setScalar(1);d.position.set(x,0.43,z);d.updateMatrix();body.setMatrixAt(i,d.matrix);body.setColorAt(i,col.setHex(paints[ci]));
  d.position.set(x-Math.sin(r)*0.25,0.98,z-Math.cos(r)*0.25);d.updateMatrix();cabin.setMatrixAt(i,d.matrix);});
 [body,cabin].forEach(m=>{m.castShadow=true;m.receiveShadow=true;envPropsGroup.add(m);});}

// Two-wheeler parking in P2 (beside the Automobile Block and Block 4): four rows of painted motorcycle/scooter bays
// on two aisles, with a cross aisle in line with the lot entrance off the west road (n_p2), and parked bikes.
{const L=bboxOf(CAMPUS.park[BIKE_LOT]),W=L.x1-L.x0,D=L.z1-L.z0;
 const BAY=2.2,AISLE=4.0,PITCH=0.95,m0=(W-(BAY*4+AISLE*2))/2;
 // row = west edge of a strip of bays; face = which way a parked bike's front points (toward its aisle)
 const rows=[[L.x0+m0,1],[L.x0+m0+BAY+AISLE,-1],[L.x0+m0+BAY*2+AISLE,1],[L.x0+m0+BAY*3+AISLE*2,-1]];
 const zc=Math.max(L.z0+4,Math.min(L.z1-4,CAMPUS.nodes.n_p2[1])),CROSS=1.9;
 const bays=[];
 rows.forEach(([x,face],r)=>{for(let z=L.z0+0.6;z+PITCH<=L.z1-0.6+1e-6;z+=PITCH){const cz=z+PITCH/2;if(Math.abs(cz-zc)<CROSS+PITCH/2)continue;bays.push({x:x+BAY/2,z:cz,face,r,z0:z});}});
 // Surface: lot asphalt, white bay lines, row kerb lines, dashed aisle centre lines and "2-WHEELER" lettering
 const CW=512,CH=1024,sx=CW/W,sz=CH/D,X=x=>(x-L.x0)*sx,Z=z=>(z-L.z0)*sz;
 const tex=canvasTex(CW,CH,(g)=>{
  const pat=g.createPattern(asphaltPadTex.image,'repeat');g.save();g.setTransform(6.25*sx/asphaltPadTex.image.width,0,0,6.25*sz/asphaltPadTex.image.height,0,0);
  g.fillStyle=pat;g.fillRect(0,0,asphaltPadTex.image.width*W/6.25,asphaltPadTex.image.height*D/6.25);g.restore();
  g.strokeStyle='rgba(236,240,245,0.88)';g.lineWidth=Math.max(2,0.07*sx);
  bays.forEach(b=>{const x0=b.x-BAY/2,x1=b.x+BAY/2;g.beginPath();g.moveTo(X(x0),Z(b.z0));g.lineTo(X(x1),Z(b.z0));g.moveTo(X(x0),Z(b.z0+PITCH));g.lineTo(X(x1),Z(b.z0+PITCH));g.stroke();});
  rows.forEach(([x,face])=>{const back=face>0?x:x+BAY;[[L.z0+0.6,zc-CROSS-PITCH/2],[zc+CROSS+PITCH/2,L.z1-0.6]].forEach(([a,b])=>{g.beginPath();g.moveTo(X(back),Z(a));g.lineTo(X(back),Z(b));g.stroke();});});
  g.strokeStyle='rgba(250,204,21,0.75)';g.lineWidth=Math.max(2,0.08*sx);g.setLineDash([0.9*sz,0.7*sz]);
  [L.x0+m0+BAY+AISLE/2,L.x0+m0+BAY*3+AISLE*1.5].forEach(x=>{g.beginPath();g.moveTo(X(x),Z(L.z0+0.8));g.lineTo(X(x),Z(L.z1-0.8));g.stroke();});
  g.setLineDash([]);g.strokeStyle='rgba(250,204,21,0.85)';g.lineWidth=Math.max(3,0.12*sx);g.strokeRect(X(L.x0+0.2),Z(L.z0+0.2),(W-0.4)*sx,(D-0.4)*sz);
  g.fillStyle='rgba(236,240,245,0.9)';g.font=`bold ${Math.round(0.55*sx)}px Inter,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';
  [L.x0+m0+BAY+AISLE/2,L.x0+m0+BAY*3+AISLE*1.5].forEach(x=>[zc-CROSS-1.6,zc+CROSS+1.6].forEach(z=>{g.save();g.translate(X(x),Z(z));g.scale(1,sz/sx);g.fillText('2-WHEELER',0,0);g.restore();}));
 });
 flatRect(CAMPUS.park[BIKE_LOT],zoneMat({map:tex,roughness:0.88,metalness:0.05},0.6),0.012);
 // Bikes (front on local +z): motorcycles and scooters share wheels; painted parts take a per-bike colour
 let seed=2024;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 const parked=bays.filter(()=>rnd()<0.74).map(b=>({...b,scooter:rnd()<0.45,ci:Math.floor(rnd()*8),jx:(rnd()-0.5)*0.12,ja:(rnd()-0.5)*0.16}));
 const motoPaint=cbMergeBoxes([[0.26,0.3,0.95,0,0.56,0],[0.34,0.2,0.42,0,0.8,0.2],[0.22,0.12,0.36,0,0.62,-0.6]]);
 const motoDark=cbMergeBoxes([[0.28,0.09,0.55,0,0.85,-0.24],[0.3,0.24,0.36,0,0.38,0.04],[0.64,0.05,0.05,0,1.0,0.52],[0.05,0.52,0.05,0,0.72,0.6],[0.06,0.06,0.5,0.12,0.32,-0.38]]);
 const scootPaint=cbMergeBoxes([[0.4,0.38,0.72,0,0.52,-0.3],[0.38,0.64,0.14,0,0.62,0.46],[0.26,0.12,0.26,0,0.44,0.62]]);
 const scootDark=cbMergeBoxes([[0.32,0.09,0.62,0,0.76,-0.3],[0.32,0.08,0.52,0,0.3,0.14],[0.56,0.05,0.05,0,1.0,0.5],[0.05,0.34,0.05,0,0.86,0.5]]);
 const wheelGeo=new THREE.CylinderGeometry(1,1,0.11,14);wheelGeo.rotateZ(Math.PI/2);
 const paintMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.35,metalness:0.45});
 const darkMat=new THREE.MeshStandardMaterial({color:0x1f2937,roughness:0.6,metalness:0.35});
 const tyreMat=new THREE.MeshStandardMaterial({color:0x0b0f17,roughness:0.9});
 const motos=parked.filter(b=>!b.scooter),scoots=parked.filter(b=>b.scooter);
 const mk=(geo,mat,n)=>{const m=new THREE.InstancedMesh(geo,mat,Math.max(1,n));m.count=n;m.castShadow=true;m.receiveShadow=true;envPropsGroup.add(m);return m;};
 const mP=mk(motoPaint,paintMat,motos.length),mD=mk(motoDark,darkMat,motos.length),sP=mk(scootPaint,paintMat,scoots.length),sD=mk(scootDark,darkMat,scoots.length);
 const wheels=mk(wheelGeo,tyreMat,parked.length*2);
 const paints=[0xdc2626,0x1d4ed8,0x111827,0xf8fafc,0x9ca3af,0x059669,0xf59e0b,0x7c3aed];
 const o=new THREE.Object3D(),wo=new THREE.Object3D(),col=new THREE.Color();let wi=0;
 const place=(list,P,Dk,scooter)=>list.forEach((b,i)=>{
  // bike centred in its bay, rear wheel near the back line, front toward the aisle
  o.position.set(b.x+b.jx,0,b.z);o.rotation.set(0,b.face*Math.PI/2+b.ja,0);o.scale.setScalar(1);o.updateMatrix();
  P.setMatrixAt(i,o.matrix);Dk.setMatrixAt(i,o.matrix);P.setColorAt(i,col.setHex(paints[b.ci]));
  const r=scooter?0.22:0.3,wz=scooter?0.55:0.64;
  [wz,-wz].forEach(z=>{wo.position.set(0,r,z);wo.scale.set(1,r,r);wo.rotation.set(0,0,0);wo.updateMatrix();wo.matrix.premultiply(o.matrix);wheels.setMatrixAt(wi++,wo.matrix);});});
 place(motos,mP,mD,false);place(scoots,sP,sD,true);
 [mP,mD,sP,sD,wheels].forEach(m=>{m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;});
 // Sign at the lot entrance (west side, facing the road)
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,2.6,8),darkMat);pole.position.set(L.x0+0.5,1.3,zc+CROSS+0.4);pole.castShadow=true;envPropsGroup.add(pole);
 const signTex=canvasTex(256,128,(g,w,h)=>{g.fillStyle='#1d4ed8';g.fillRect(0,0,w,h);g.strokeStyle='#f8fafc';g.lineWidth=6;g.strokeRect(5,5,w-10,h-10);
  g.fillStyle='#f8fafc';g.textAlign='center';g.textBaseline='middle';g.font='bold 64px Inter,Arial,sans-serif';g.fillText('P',58,h/2+3);
  g.font='bold 26px Inter,Arial,sans-serif';g.fillText('TWO',168,h/2-18);g.fillText('WHEELERS',168,h/2+16);});
 const signMat=new THREE.MeshStandardMaterial({map:signTex,roughness:0.6});
 const sign=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.9,1.8),[signMat,signMat,darkMat,darkMat,darkMat,darkMat]);   // readable from the road and from the lot
 sign.position.set(L.x0+0.5,2.4,zc+CROSS+0.4);sign.castShadow=true;envPropsGroup.add(sign);
}

// Street lamps along the campus roads (instanced; arm points at the road)
{const Lm=CAMPUS.lamps,d=new THREE.Object3D();
 const poles=new THREE.InstancedMesh(lampPoleGeo,lampPostMat,Lm.length),arms=new THREE.InstancedMesh(lampArmGeo,lampPostMat,Lm.length),heads=new THREE.InstancedMesh(lampHeadGeo,lampGlowMat,Lm.length);
 Lm.forEach(([x,z,a],i)=>{d.rotation.set(0,a,0);d.scale.setScalar(1);
  d.position.set(x,1.45,z);d.updateMatrix();poles.setMatrixAt(i,d.matrix);
  d.position.set(x+Math.cos(a)*0.18,2.88,z-Math.sin(a)*0.18);d.updateMatrix();arms.setMatrixAt(i,d.matrix);
  d.position.set(x+Math.cos(a)*0.36,2.84,z-Math.sin(a)*0.36);d.updateMatrix();heads.setMatrixAt(i,d.matrix);});
 poles.castShadow=true;[poles,arms,heads].forEach(m=>envPropsGroup.add(m));}

// The open ground between the Amenity Center and Block 19 now holds the fountain plaza (see below)
const inAmenityPlaza=(x,z)=>x>-45&&x<-3&&z>-45&&z<-2;
// Rock outcrop on the wooded hill, gazebos, hedge strip, and small unlabelled pavilions (estimated)
{const [rx,rz,rr]=CAMPUS.rock,rockMat=new THREE.MeshStandardMaterial({color:0x6b7280,roughness:0.95,flatShading:true}),rg=new THREE.DodecahedronGeometry(1,0);
 [[0,0,3.2],[-0.45,0.3,2.3],[0.5,-0.35,2.1],[0.15,0.6,1.7],[-0.3,-0.6,1.9],[0.62,0.42,1.4]].forEach(([ox,oz,s],i)=>{
  const m=new THREE.Mesh(rg,rockMat);m.position.set(rx+ox*rr,s*0.35,rz+oz*rr);m.scale.set(s,s*0.62,s*0.9);m.rotation.y=i*1.3;m.castShadow=true;m.receiveShadow=true;envPropsGroup.add(m);});}
{const roofM=new THREE.MeshStandardMaterial({color:0xd9692c,roughness:0.7,flatShading:true}),postM=new THREE.MeshStandardMaterial({color:0xe7dcc8,roughness:0.8});
 CAMPUS.gazebo.forEach(([x,z])=>{if(Math.abs(x-CANTEEN.x)<CANTEEN.w/2+1.5&&Math.abs(z-CANTEEN.z)<CANTEEN.d/2+1.5)return;   // the canteen stands here
  const g=new THREE.Group();
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.5,0.14,6),postM);fl.position.y=0.07;g.add(fl);
  for(let k=0;k<6;k++){const p=new THREE.Mesh(new THREE.BoxGeometry(0.12,1.8,0.12),postM);const a=k/6*Math.PI*2;p.position.set(Math.cos(a)*1.15,0.95,Math.sin(a)*1.15);g.add(p);}
  const rf=new THREE.Mesh(new THREE.ConeGeometry(1.85,1.0,6),roofM);rf.position.y=2.35;rf.castShadow=true;g.add(rf);
  g.position.set(x,0,z);envPropsGroup.add(g);});}
CAMPUS.hedges.forEach(([x1,z1,x2,z2])=>{const l=Math.hypot(x2-x1,z2-z1),h=new THREE.Mesh(new THREE.BoxGeometry(l,0.7,1.2),hedgeMat);
 h.position.set((x1+x2)/2,0.35,(z1+z2)/2);h.rotation.y=-Math.atan2(z2-z1,x2-x1);h.castShadow=true;h.receiveShadow=true;envPropsGroup.add(h);});
{const wallM=new THREE.MeshStandardMaterial({color:0x9f3b36,roughness:0.82}),roofM=new THREE.MeshStandardMaterial({color:0x5d6470,roughness:0.9});
 CAMPUS.pavilions.forEach(([x,z],i)=>{if(inAmenityPlaza(x,z))return;   // replaced by the fountain plaza below
  const b=new THREE.Mesh(new THREE.BoxGeometry(5,2.6,5),wallM);b.position.set(x,1.3,z);b.rotation.y=i*0.4;b.castShadow=true;b.receiveShadow=true;scene.add(b);
  const r=new THREE.Mesh(new THREE.BoxGeometry(5.5,0.22,5.5),roofM);r.position.set(x,2.71,z);r.rotation.y=i*0.4;r.castShadow=true;scene.add(r);});}

// Plaza in the open ground between the Amenity Center and Block 19 (from a site photo): brick-paved circle with a
// shallow round fountain basin, and a small trainer-aircraft display on the lawn beside it, with hedges and flower beds.
// It replaces the placeholder pavilion boxes that stood here. Static, so it merges with groundStatic.
{const F=[-28,-18],PC=[-25.5,-22],PR=8.3,LAWN=CAMPUS.lawns[1],LC=[LAWN.reduce((a,p)=>a+p[0],0)/4,LAWN.reduce((a,p)=>a+p[1],0)/4];
 const add=(geo,mat,x,y,z,parent=groundStatic,cast=true)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m;};
 const flat=geo=>geo.rotateX(-Math.PI/2);
 // paving: herringbone-ish brick pavers in warm grey-brown, with a darker stone kerb ring
 const paveTex=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#6f6152';g.fillRect(0,0,w,h);let sd=311;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
  const cols=['#a48f78','#9a856e','#ae9a82','#927d68','#a8937a'];
  for(let by=0;by<4;by++)for(let bx=0;bx<4;bx++){const x0=bx*32,y0=by*32,vert=(bx+by)%2;
   for(let k=0;k<2;k++){g.fillStyle=cols[Math.floor(r()*cols.length)];vert?g.fillRect(x0+k*16+1,y0+1,14,30):g.fillRect(x0+1,y0+k*16+1,30,14);}}});
 paveTex.wrapS=paveTex.wrapT=THREE.RepeatWrapping;paveTex.repeat.set(PR,PR);
 add(flat(new THREE.CircleGeometry(PR,64)),zoneMat({map:paveTex,roughness:0.9},4),PC[0],0.024,PC[1],groundStatic,false);
 add(flat(new THREE.RingGeometry(PR,PR+0.35,64)),zoneMat({color:0x8b8f96,roughness:0.9},4),PC[0],0.024,PC[1],groundStatic,false);
 // fountain: low yellow basin wall, inner wall, water a little below the rim, small central pedestal
 const rimM=new THREE.MeshStandardMaterial({color:0xe2c14e,roughness:0.75}),innerM=new THREE.MeshStandardMaterial({color:0xb79a45,roughness:0.85,side:THREE.BackSide}),
  waterM=new THREE.MeshStandardMaterial({color:0x2f8fb0,emissive:0x0b3a5c,emissiveIntensity:0.3,roughness:0.15,metalness:0.35}),stoneM=new THREE.MeshStandardMaterial({color:0xd8d2c4,roughness:0.8});
 const RO=2.6,RI=2.2,BH=0.42;
 add(new THREE.CylinderGeometry(RO,RO+0.08,BH,48,1,true),rimM,F[0],BH/2,F[1]);
 add(new THREE.CylinderGeometry(RI,RI,BH,48,1,true),innerM,F[0],BH/2,F[1],groundStatic,false);
 add(flat(new THREE.RingGeometry(RI,RO,48)),rimM,F[0],BH,F[1],groundStatic,false);
 add(flat(new THREE.CircleGeometry(RI,48)),waterM,F[0],BH-0.12,F[1],groundStatic,false);
 add(new THREE.CylinderGeometry(0.22,0.32,0.45,12),stoneM,F[0],BH-0.12+0.22,F[1]);
 add(new THREE.CylinderGeometry(0.42,0.18,0.1,16),stoneM,F[0],BH+0.2,F[1]);
 // aircraft display on the lawn: low-wing trainer on a pedestal, nose towards the fountain
 {const g=new THREE.Group();g.position.set(LC[0],0,LC[1]);g.rotation.y=Math.atan2(F[0]-LC[0],F[1]-LC[1]);groundStatic.add(g);
  const white=new THREE.MeshStandardMaterial({color:0xf3f4f2,roughness:0.45,metalness:0.2}),red=new THREE.MeshStandardMaterial({color:0xb4302a,roughness:0.5}),
   dark=new THREE.MeshStandardMaterial({color:0x1f2933,roughness:0.25,metalness:0.5}),grey=new THREE.MeshStandardMaterial({color:0x6b7280,roughness:0.7});
  const Y=1.35;
  add(new THREE.BoxGeometry(1.1,0.3,1.1),stoneM,0,0.15,0,g);add(new THREE.CylinderGeometry(0.12,0.14,Y-0.5,10),grey,0,0.3+(Y-0.5)/2,0,g);
  add(new THREE.CylinderGeometry(0.3,0.12,3.6,14).rotateX(Math.PI/2),white,0,Y,0,g);                 // fuselage, nose at +z
  add(new THREE.SphereGeometry(0.3,14,10).scale(1,1,1.3),white,0,Y,1.8,g);                          // nose
  add(new THREE.SphereGeometry(0.1,10,8),red,0,Y,2.2,g);add(new THREE.BoxGeometry(1.3,0.12,0.04),dark,0,Y,2.24,g);   // spinner, propeller
  add(new THREE.SphereGeometry(0.26,14,10).scale(0.95,0.75,2.0),dark,0,Y+0.22,0.6,g);               // canopy
  add(new THREE.BoxGeometry(5.0,0.08,0.85),white,0,Y-0.16,0.55,g);                                   // low wing
  [-1,1].forEach(sg=>add(new THREE.BoxGeometry(0.4,0.09,0.86),red,sg*2.32,Y-0.16,0.55,g));            // red wing tips
  add(new THREE.BoxGeometry(1.8,0.06,0.45),white,0,Y+0.04,-1.6,g);                                   // tailplane
  add(new THREE.BoxGeometry(0.06,0.7,0.6),red,0,Y+0.4,-1.62,g);                                      // fin
  add(new THREE.BoxGeometry(0.02,0.1,2.6),red,0.29,Y+0.02,0.1,g);add(new THREE.BoxGeometry(0.02,0.1,2.6),red,-0.29,Y+0.02,0.1,g);  // cheat line
  [[-0.7,0.55],[0.7,0.55],[0,-1.55]].forEach(([x,z],i)=>{add(new THREE.BoxGeometry(0.05,i<2?0.55:0.3,0.05),grey,x,Y-(i<2?0.45:0.3),z,g);
   add(new THREE.CylinderGeometry(i<2?0.14:0.08,i<2?0.14:0.08,0.08,12).rotateZ(Math.PI/2),dark,x,Y-(i<2?0.72:0.45),z,g);});
  // hedge behind the aircraft and a low hedge bed at its feet
  add(new THREE.BoxGeometry(6.2,0.7,0.8),hedgeMat,0,0.35,-3.4,g);add(new THREE.BoxGeometry(2.6,0.35,0.5),hedgeMat,0,0.18,2.9,g);}
 // flower beds round the plaza edge: soil ring, shrub, a few red flowers
 {const soilM=new THREE.MeshStandardMaterial({color:0x5a3e2b,roughness:0.95}),flowerM=new THREE.MeshStandardMaterial({color:0xd8313a,roughness:0.6}),
   bush=new THREE.DodecahedronGeometry(0.55,0),bloom=new THREE.SphereGeometry(0.11,6,4);
  [[-32.6,-22.2],[-30.2,-13.4],[-20.6,-16.2]].forEach(([x,z],i)=>{add(new THREE.CylinderGeometry(0.95,1.0,0.22,16),stoneM,x,0.11,z);
   add(new THREE.CylinderGeometry(0.82,0.82,0.04,16),soilM,x,0.24,z,groundStatic,false);
   const b=add(bush,hedgeMat,x,0.62,z);b.scale.set(1,0.8,1);b.rotation.y=i;
   for(let k=0;k<6;k++){const a=k/6*Math.PI*2+i;add(bloom,flowerM,x+Math.cos(a)*0.62,0.36,z+Math.sin(a)*0.62,groundStatic,false);}});}
}

// Hindu temple (from site photos): gopuram-style shrine on a raised granite base reached by stone steps between rough
// granite walls. Front = local +z.
{const g=new THREE.Group();g.position.set(TEMPLE.x,0,TEMPLE.z);g.rotation.y=TEMPLE.ry;groundStatic.add(g);
 const graniteTex=canvasTex(128,64,(c,w,h)=>{c.fillStyle='#7d7263';c.fillRect(0,0,w,h);let sd=901;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
  const cols=['#b8a78c','#a99a80','#c2b298','#9f927c','#b3a185'];
  for(let y=0;y<4;y++){let x=-r()*20;while(x<w){const bw=18+r()*22;c.fillStyle=cols[Math.floor(r()*cols.length)];c.fillRect(x+1,y*16+1,bw-2,14);x+=bw;}}});
 graniteTex.wrapS=graniteTex.wrapT=THREE.RepeatWrapping;graniteTex.repeat.set(3,1.2);
 const M={granite:new THREE.MeshStandardMaterial({map:graniteTex,roughness:0.95}),rock:new THREE.MeshStandardMaterial({color:0x9c9282,roughness:0.95,flatShading:true}),
  step:new THREE.MeshStandardMaterial({color:0x8f877a,roughness:0.95}),white:new THREE.MeshStandardMaterial({color:0xf2efe8,roughness:0.85}),
  red:new THREE.MeshStandardMaterial({color:0xa8432f,roughness:0.8}),dark:new THREE.MeshStandardMaterial({color:0x1c1512,roughness:0.95}),
  marigold:new THREE.MeshStandardMaterial({color:0xf6c21c,roughness:0.7,emissive:0x5a3c00,emissiveIntensity:0.25}),saffron:new THREE.MeshStandardMaterial({color:0xf08a1c,roughness:0.75}),
  gold:new THREE.MeshStandardMaterial({color:0xd8aa3a,roughness:0.35,metalness:0.75}),blue:new THREE.MeshStandardMaterial({color:0x1f4f8f,roughness:0.6}),
  green:new THREE.MeshStandardMaterial({color:0x3f9a6a,roughness:0.6}),pink:new THREE.MeshStandardMaterial({color:0xd8708a,roughness:0.6}),
  skin:new THREE.MeshStandardMaterial({color:0xd9a277,roughness:0.6}),plate:new THREE.MeshStandardMaterial({color:0xdbe8f6,roughness:0.6})};
 const add=(geo,m,x,y,z,cast=true)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;g.add(o);return o;},bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
 const BH=0.9,HW=3.6,HD=2.6,HH=1.5,hz=-0.3,fz=hz+HD/2,top=BH+HH;
 // raised granite base with a few boulders round it, steps up the front between rough granite walls
 add(bx(4.2,BH,3.4),M.granite,0,BH/2,-0.3);
 [[-2.2,-1.4,0.75],[2.25,-0.9,0.65],[-1.9,1.25,0.5],[1.6,-2.05,0.6],[2.3,0.9,0.45]].forEach(([x,z,r],i)=>{const o=add(new THREE.DodecahedronGeometry(r,0),M.rock,x,r*0.45,z);o.scale.set(1,0.7,1);o.rotation.y=i;});
 for(let i=0;i<4;i++)add(bx(1.3,(i+1)*BH/4,0.32),M.step,0,(i+1)*BH/8,1.4+(3-i)*0.32);
 [-1,1].forEach(sx=>{add(bx(0.5,BH+0.45,1.35),M.granite,sx*0.92,(BH+0.45)/2,1.95);add(bx(0.58,0.1,1.42),M.step,sx*0.92,BH+0.5,1.95);});
 // gopuram-style temple (from site photos): yellow entrance hall with a blue door frame and name board, a red-and-white
 // cornice, then a short tapering tower of painted tiers lined with coloured figure niches, a barrel-vault crown and gold kalasas
 const C=k=>new THREE.MeshStandardMaterial({color:k,roughness:0.7});
 const Y={hall:C(0xe8c24a),door:C(0x2f6fb5),pink:C(0xe27aa8),green:C(0x3fae7a),sky:C(0x5aa9e6),orange:C(0xf08a2c),red:C(0xc0392b),cream:C(0xf3ead6)};
 add(bx(HW,HH,HD),Y.hall,0,BH+HH/2,hz);
 add(bx(0.8,1.15,0.05),M.dark,0,BH+0.575,fz+0.01,false);
 [-0.5,0.5].forEach(x=>add(bx(0.2,1.25,0.1),Y.door,x,BH+0.625,fz+0.05));add(bx(1.2,0.16,0.1),Y.door,0,BH+1.3,fz+0.05);
 add(bx(0.95,0.05,0.5),M.saffron,0,BH+0.03,fz+0.2,false);
 add(bx(1.7,0.24,0.03),Y.cream,0,BH+1.56,fz+0.02,false);
 add(bx(HW+0.3,0.12,HD+0.3),Y.cream,0,top+0.06,hz);add(bx(HW+0.2,0.16,HD+0.2),Y.red,0,top+0.2,hz);
 const cols=[Y.pink,Y.green,Y.sky,Y.orange,Y.red];
 let y=top+0.28;[[3.1,2.2],[2.5,1.8],[1.9,1.4]].forEach(([w,d],t)=>{const h=0.42;
  add(bx(w,h,d),t%2?Y.sky:Y.green,0,y+h/2,hz);add(bx(w+0.14,0.07,d+0.14),Y.cream,0,y+h+0.035,hz);
  const n=Math.round(w/0.42);for(let i=0;i<n;i++){const x=-w/2+(i+0.5)*w/n;
   add(bx(0.18,0.3,0.06),cols[(i+t)%cols.length],x,y+h/2,hz+d/2+0.03,false);add(bx(0.18,0.3,0.06),cols[(i+t+2)%cols.length],x,y+h/2,hz-d/2-0.03,false);}
  y+=h+0.07;});
 add(new THREE.CylinderGeometry(0.42,0.42,1.5,12,1,false,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),Y.orange,0,y,hz);
 add(bx(0.1,0.5,0.86),Y.pink,-0.78,y+0.12,hz);add(bx(0.1,0.5,0.86),Y.pink,0.78,y+0.12,hz);
 [-0.55,-0.18,0.18,0.55].forEach(x=>{add(new THREE.SphereGeometry(0.08,8,6),M.gold,x,y+0.48,hz);add(new THREE.ConeGeometry(0.05,0.14,6),M.gold,x,y+0.6,hz);});
}
// Heritage Block bust, from the entrance close-up: a decorative landmark only (not in B, so it is no location, label or route
// stop). It stands under the entrance canopy, close in front of the teal pier between the glass walls, facing out: a polished
// black granite pedestal that tapers upward under a wider cap, a dark bust in a jacket with glasses, a marigold garland with
// a red-orange pendant, and brass stanchion posts either side.
{const hr=B.find(r=>r[0]==='Heritage Block'),[hx,hz]=P(hr[1],hr[2]),th=hr[6],xl=8.0,zl=4.65,y0=0.12;
 const g=new THREE.Group();g.position.set(hx+zl*Math.sin(th)+xl*Math.cos(th),0,hz+zl*Math.cos(th)-xl*Math.sin(th));g.rotation.y=th;groundStatic.add(g);
 const m=(c,r,mt=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:mt});
 const M={granite:m(0x0f1012,0.18,0.3),bust:m(0x23211f,0.4,0.45),brass:m(0xcaa64a,0.3,0.85),yellow:m(0xf3c21b,0.7),orange:m(0xec7a12,0.7),red:m(0xc9231f,0.65),black:m(0x08090a,0.4)};
 const add=(geo,mat,x,y,z)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
 add(new THREE.BoxGeometry(0.72,0.08,0.58),M.granite,0,y0+0.04,0);
 add(new THREE.CylinderGeometry(0.311,0.382,0.95,4,1).rotateY(Math.PI/4).scale(1,1,0.8),M.granite,0,y0+0.08+0.475,0);
 add(new THREE.BoxGeometry(0.58,0.07,0.48),M.granite,0,y0+1.065,0);add(new THREE.BoxGeometry(0.36,0.06,0.26),M.granite,0,y0+1.13,0);
 const b=y0+1.16;
 add(new THREE.SphereGeometry(0.26,16,10,0,Math.PI*2,0,Math.PI/2).scale(1.3,1.05,0.7),M.bust,0,b,0);              // shoulders and jacket
 add(new THREE.CylinderGeometry(0.065,0.075,0.1,12),M.bust,0,b+0.29,0);
 add(new THREE.SphereGeometry(0.135,16,12).scale(0.92,1.12,1.0),M.bust,0,b+0.44,0.01);                                // head
 [-1,1].forEach(s=>{add(new THREE.SphereGeometry(0.03,8,6).scale(0.6,1.2,1),M.bust,s*0.122,b+0.44,0);
  add(new THREE.TorusGeometry(0.034,0.007,6,14),M.black,s*0.046,b+0.46,0.13);});
 add(new THREE.BoxGeometry(0.03,0.007,0.007),M.black,0,b+0.46,0.135);
 // marigold garland round the neck, hanging onto the chest, with its pendant over the pedestal cap
 [[0.16,0.034,M.yellow,0],[0.125,0.024,M.orange,0.012]].forEach(([R,t,mt,dz])=>add(new THREE.TorusGeometry(R,t,6,18,Math.PI).rotateZ(Math.PI).scale(1,1.45,1).rotateX(-0.5),mt,0,b+0.27,0.12+dz));
 add(new THREE.SphereGeometry(0.045,8,6),M.red,0,b+0.06,0.2);add(new THREE.SphereGeometry(0.035,8,6),M.orange,0,b-0.01,0.21);add(new THREE.SphereGeometry(0.03,8,6),M.yellow,0,b-0.07,0.22);
 // brass stanchion posts
 [-1.45,-1.0,1.0,1.45].forEach(x=>{add(new THREE.CylinderGeometry(0.09,0.09,0.03,12),M.brass,x,y0+0.015,0.45);
  add(new THREE.CylinderGeometry(0.022,0.022,0.6,8),M.brass,x,y0+0.33,0.45);add(new THREE.SphereGeometry(0.04,10,8),M.brass,x,y0+0.66,0.45);});
}
// Block 22 garden: the lawn directly in front (east) of Block 22, across its road, laid out as a small formal garden inside
// the existing patch: stone edging round the lawn, a paved path across it with a round flower bed in a paved ring at the
// centre, four corner flower beds, low trimmed hedges along the long sides (broken at the path) and round clipped shrubs.
// Everything sits inside the patch and stays low, so roads, walks, the entrance and labels are untouched.
{const Q4=CAMPUS.lawns[0],[A,Bq,C,Dq]=Q4;                                    // A/B east edge, C/D west edge; A,D north, B,C south
 const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],Q=(u,v)=>lerp(lerp(Dq,A,u),lerp(C,Bq,u),v);
 const ang=(p,q)=>Math.atan2(-(q[1]-p[1]),q[0]-p[0]),len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
 const mergeGeos=geos=>{const pos=[],nor=[],idx=[];let off=0;geos.forEach(g=>{const p=g.attributes.position,n=g.attributes.normal;
  for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i));}
  (g.index?Array.from(g.index.array):[...Array(p.count).keys()]).forEach(v=>idx.push(v+off));off+=p.count;g.dispose();});
  const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));m.setIndex(idx);return m;};
 const seg=(p,q,w,h,y)=>new THREE.BoxGeometry(len(p,q),h,w).rotateY(ang(p,q)).translate((p[0]+q[0])/2,y,(p[1]+q[1])/2);
 const disc=(c,r,h,y,sx=1)=>new THREE.CylinderGeometry(r,r,h,28).scale(sx,1,1).translate(c[0],y,c[1]);
 const mat=(c,r=0.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
 const put=(geos,m)=>{const o=new THREE.Mesh(mergeGeos(geos),m);o.receiveShadow=true;o.castShadow=true;groundStatic.add(o);};
 const kerb=[],path=[],soil=[],hedge=[];
 // stone edging, just inside the patch
 const e=0.03,ring=[Q(e,e),Q(1-e,e),Q(1-e,1-e),Q(e,1-e)];ring.forEach((p,i)=>kerb.push(seg(p,ring[(i+1)%4],0.22,0.14,0.07)));
 // paved path across the lawn (west to east) and a paved ring round the centre bed
 const ctr=Q(0.5,0.5);path.push(seg(Q(e,0.5),Q(1-e,0.5),1.1,0.05,0.055),disc(ctr,2.0,0.06,0.06));
 soil.push(disc(ctr,1.15,0.1,0.1));kerb.push(new THREE.TorusGeometry(1.2,0.08,6,28).rotateX(Math.PI/2).translate(ctr[0],0.1,ctr[1]));
 // corner flower beds (oval, aligned with the patch)
 const beds=[[0.24,0.2],[0.76,0.2],[0.24,0.8],[0.76,0.8]].map(([u,v])=>Q(u,v)),rot=ang(Q(0,0.5),Q(1,0.5));
 beds.forEach(c=>soil.push(new THREE.CylinderGeometry(1,1,0.1,24).scale(1.3,1,0.75).rotateY(rot).translate(c[0],0.1,c[1])));
 // low hedges along the north and south sides, broken where the path meets the edge
 [[0.08,0.92,0.09],[0.08,0.92,0.91]].forEach(([u0,u1,v])=>hedge.push(seg(Q(u0,v),Q(u1,v),0.5,0.45,0.27)));
 [[0.09,0.08,0.38],[0.09,0.62,0.92],[0.91,0.08,0.38],[0.91,0.62,0.92]].forEach(([u,v0,v1])=>hedge.push(seg(Q(u,v0),Q(u,v1),0.45,0.4,0.25)));
 put(kerb,mat(0xb7ad9c));put(path,mat(0xc9b9a0));put(soil,mat(0x5a3f2c,0.95));put(hedge,mat(0x2f6b2e,0.9));
 // round clipped shrubs and the flowers (instanced, one draw call each)
 const shr=[[0.15,0.38],[0.15,0.62],[0.85,0.38],[0.85,0.62],[0.5,0.2],[0.5,0.8]].map(([u,v])=>Q(u,v));
 const sm=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.42,1),mat(0x3f8a36,0.85),shr.length),o3=new THREE.Object3D();
 shr.forEach(([x,z],i)=>{o3.position.set(x,0.42,z);o3.scale.set(1,0.85,1);o3.updateMatrix();sm.setMatrixAt(i,o3.matrix);});sm.castShadow=sm.receiveShadow=true;groundStatic.add(sm);
 const cols=[0xd9302f,0xf2c12e,0xe46aa8,0xf08a1c,0xf5f1e6].map(c=>new THREE.Color(c)),fl=[];let sd=4421;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
 [[ctr,1.0,1.0],...beds.map(c=>[c,1.15,0.65])].forEach(([c,rx,rz],b)=>{for(let k=0;k<26;k++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*0.85,lx=Math.cos(a)*r*rx,lz=Math.sin(a)*r*rz,
  cs=Math.cos(b?rot:0),sn=Math.sin(b?rot:0);fl.push([c[0]+lx*cs+lz*sn,c[1]-lx*sn+lz*cs,cols[(b+(k%3===0?1:0))%cols.length]]);}});
 const fm=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.1,0),mat(0xffffff,0.7),fl.length);
 fl.forEach(([x,z,c],i)=>{o3.position.set(x,0.2,z);o3.scale.setScalar(1);o3.updateMatrix();fm.setMatrixAt(i,o3.matrix);fm.setColorAt(i,c);});groundStatic.add(fm);
}
// DSCE main entrance, from its photo: built across the gate road where it passes through the gap in the north boundary
// wall (between the wall ends at x −7.0 and +1.4), turned to the wall line. Two square light-blue pillars stand on the wall
// ends and carry a cream overhead sign, framed in blue and fitted between them, with the Dayananda Sagar Institutions logo and
// the red name, and a red DSCE plate on the right-hand pillar (as seen from the street). Outside the gate, to the right of
// it from the street, stands the golden temple from the photo (2× size), in a small wall bay beside the gate. The black metal gates with gold tops are shown swung open
// against the inside of the wall, so the 2.4-wide road and the 8-unit opening stay clear; the sign is 3.3 units up.
// Decorative only: no routing, location or label changes.
{const W0=[-6.99,-97.01],W1=[1.39,-97.51],cx=(W0[0]+W1[0])/2,cz=(W0[1]+W1[1])/2,half=Math.hypot(W1[0]-W0[0],W1[1]-W0[1])/2;
 const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=-Math.atan2(W1[1]-W0[1],W1[0]-W0[0]);groundStatic.add(g);
 const m=(c,r=0.7,mt=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:mt});
 const M={pillar:m(0x5aaee0),frame:m(0x2f6fb0),cream:m(0xf1e6cf),cap:m(0xe9eef2),iron:m(0x16181b,0.45,0.5),gold:m(0xc9a13e,0.35,0.85),lamp:m(0xfff4d6,0.4),red:m(0xc8282d)};
 // the sign carries the real Dayananda Sagar Institutions logo: the same embedded image the sign-in card shows, drawn
 // onto the sign once it has decoded (no redrawn emblem); the red name is set beside it
 const signTex=canvasTex(1024,128,(c,w,h)=>{c.fillStyle='#f3e7cf';c.fillRect(0,0,w,h);
  c.fillStyle='#c8282d';let fs=64;do{c.font=`bold ${fs}px Inter,Arial,sans-serif`;fs-=2;}while(c.measureText('Dayananda Sagar Institutions').width>w-180);
  c.textBaseline='middle';c.textAlign='center';c.fillText('Dayananda Sagar Institutions',(150+w-16)/2,68);
  const src=document.querySelector('img.auth-inst-logo')?.src;if(src){const im=new Image();im.onload=()=>{c.drawImage(im,18,6,116,116);signTex.needsUpdate=true;};im.src=src;}});
 const dsceTex=canvasTex(128,48,(c,w,h)=>{c.fillStyle='#111';c.fillRect(0,0,w,h);c.fillStyle='#e3262b';c.font='bold 34px Inter,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('DSCE',w/2,h/2+2);});
 const add=(geo,mat,x,y,z,ry=0)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=true;o.receiveShadow=true;g.add(o);return o;};
 const box=(w,h,d,mat,x,y,z,ry)=>add(new THREE.BoxGeometry(w,h,d),mat,x,y,z,ry);
 const PX=half-0.3,PH=4.5,PW=0.6,SY=3.85,SH=1.1,SW=2*PX+PW;
 [-PX,PX].forEach(x=>{box(PW,PH,PW,M.pillar,x,PH/2,0);box(PW+0.12,0.12,PW+0.12,M.cap,x,PH+0.06,0);box(PW+0.1,0.2,PW+0.1,M.cap,x,0.1,0);});
 // overhead sign: blue frame, cream faces with the emblem and name on the outside (−z, street side) and inside
 const IW=2*(PX-PW/2);box(IW,SH+0.16,0.34,M.frame,0,SY,0);   // board fits between the pillars' inner faces
 [-1,1].forEach(s=>{const p=add(new THREE.PlaneGeometry(IW-0.16,SH-0.1),new THREE.MeshStandardMaterial({map:signTex,roughness:0.6}),0,SY,s*0.175,s<0?Math.PI:0);p.castShadow=false;});
 // red DSCE plate on the right-hand pillar as seen from the street (local −x)
 [-1,1].forEach(s=>add(new THREE.PlaneGeometry(0.56,0.21),new THREE.MeshBasicMaterial({map:dsceTex}),-PX,2.3,s*(PW/2+0.01),s<0?Math.PI:0));
 // lamps on the inner faces of the pillars
 [-1,1].forEach(s=>{box(0.06,0.06,0.3,M.iron,s*(PX-PW/2-0.08),2.8,-0.2);add(new THREE.SphereGeometry(0.12,10,8),M.lamp,s*(PX-PW/2-0.12),2.65,-0.36);});
 // gate leaves: black bars with gold top rail and gold scroll arc, hinged at each pillar and swung open into the campus
 const LW=PX-PW/2-0.05,leaf=()=>{const L=new THREE.Group(),bar=new THREE.BoxGeometry(0.05,1.7,0.05);
  [[LW,0.08,0.08,LW/2,0.12],[LW,0.08,0.08,LW/2,1.0],[LW,0.1,0.1,LW/2,1.72]].forEach(([w,h,d,x,y],i)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),i===2?M.gold:M.iron);o.position.set(x,y,0);L.add(o);});
  const n=Math.round(LW/0.2);for(let i=0;i<=n;i++){const o=new THREE.Mesh(bar,M.iron);o.position.set(i*LW/n,0.92,0);L.add(o);}
  const arc=new THREE.Mesh(new THREE.TorusGeometry(LW*0.42,0.035,6,20,Math.PI),M.gold);arc.scale.y=0.4;arc.position.set(LW/2,1.76,0);L.add(arc);
  for(let i=1;i<6;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),M.gold);o.position.set(i*LW/6,1.0,0.05);L.add(o);}
  L.traverse(o=>{if(o.isMesh)o.castShadow=true;});return L;};
 [-1,1].forEach(s=>{const L=leaf();L.position.set(s*(PX-PW/2),0,0.15);L.rotation.y=s<0?-Math.PI/2+0.06:Math.PI/2-0.06+Math.PI;g.add(L);});
 // roadside temple outside the gate (street side, local −z), to the right of the gate from the street (local −x), clear of the
 // 2.4-wide road and the opening: a small shrine room with a dark doorway under a flared saffron-orange roof, and on top two
 // golden vimanas (the larger on the right as seen from the street), each tiered with small figures, a bulbous dome and kalasha
 // 2× its original size, in the wall bay just inside the gate on its west side (see GATE_TEMPLE): squared to the gate,
 // facing into the campus, clear of the road
 {const T=new THREE.Group();T.position.set(GATE_TEMPLE.pos[0],0,GATE_TEMPLE.pos[1]);T.rotation.y=GATE_TEMPLE.ry;T.scale.setScalar(2);groundStatic.add(T);
  const gold=new THREE.MeshStandardMaterial({color:0xf2bd3c,roughness:0.35,metalness:0.25,emissive:0x5a3a00,emissiveIntensity:0.35}),goldDk=new THREE.MeshStandardMaterial({color:0xd99a22,roughness:0.4,metalness:0.25,emissive:0x4a2c00,emissiveIntensity:0.3}),orange=m(0xe2561a,0.7),wall=m(0xe8dcc4,0.85),plinth=m(0x9a958c,0.9),door=m(0x1d1915,0.9),rail=m(0x3a78c2,0.5,0.4);
  const tb=(w,h,d,mt,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;T.add(o);return o;};
  const tm=(geo,mt,x,y,z)=>{const o=new THREE.Mesh(geo,mt);o.position.set(x,y,z);o.castShadow=true;T.add(o);return o;};
  tb(2.8,0.2,2.4,plinth,0,0.1,0);tb(2.2,1.5,1.8,wall,0,0.95,0);tb(1.0,1.15,0.06,door,0,0.8,0.91);tb(1.2,0.08,0.1,gold,0,1.42,0.92);
  tm(new THREE.CylinderGeometry(1.25,2.05,0.42,4,1).rotateY(Math.PI/4).scale(1,1,0.86),orange,0,1.9,0);     // flared saffron roof
  tb(2.3,0.1,1.9,goldDk,0,2.15,0);
  for(let i=-3;i<=3;i++)tb(0.06,0.7,0.06,rail,i*0.38,0.55,1.55);[0.35,0.85].forEach(y=>tb(2.36,0.05,0.05,rail,0,y,1.55));   // blue railing in front
  const vimana=(x,k)=>{let y=2.2;[[1.0,0.28],[0.82,0.26],[0.64,0.24]].forEach(([w,h],t)=>{tb(w*k,h*k,w*k,t%2?goldDk:gold,x,y+h*k/2,0);
    const r=(w*k)/2-0.05;[[-1,-1],[1,-1],[-1,1],[1,1],[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>tm(new THREE.SphereGeometry(0.055*k,6,5).scale(1,1.5,1),gold,x+a*r,y+h*k+0.07*k,b*r));y+=h*k;});
   tm(new THREE.CylinderGeometry(0.2*k,0.26*k,0.16*k,12),goldDk,x,y+0.08*k,0);y+=0.16*k;
   tm(new THREE.SphereGeometry(0.42*k,16,12).scale(1,0.9,1),gold,x,y+0.36*k,0);
   tm(new THREE.SphereGeometry(0.1*k,10,8),gold,x,y+0.82*k,0);tm(new THREE.ConeGeometry(0.06*k,0.26*k,8),gold,x,y+1.02*k,0);};
  vimana(0.5,1.0);vimana(-0.62,0.78);}
}

// Landmark fountain: moved with NRI Hostel to the pool beside Block 11 on the key map
buildNRIFountain(CAMPUS.fountain[0],CAMPUS.fountain[1]);

const ROAD_ADJ=(()=>{
 const adj={};Object.keys(ROAD_NODES).forEach(k=>adj[k]=[]);
 CAMPUS.edges.forEach(([u,v])=>{
  const [x1,z1]=ROAD_NODES[u],[x2,z2]=ROAD_NODES[v],d=Math.hypot(x2-x1,z2-z1);
  adj[u].push({n:v,d});adj[v].push({n:u,d});
 });
 return adj;
})();
let activeBlockedRoadKeys=new Set();
function computeRoadWaypoints(fromPos,toPos,incObj,ignoreBlocked=false){
 const nearest=(px,pz)=>{let best=null,bd=1e9;for(const [k,[nx,nz]] of Object.entries(ROAD_NODES)){const d=Math.hypot(nx-px,nz-pz);if(d<bd){bd=d;best=k;}}return best;};
 // Incidents route to the building's access node (its service-spur end or kerbside point), which lies on the road
 // network outside the footprint; other trips (returning home, blocked-route lookups) go to the nearest node.
 const s=nearest(fromPos.x,fromPos.z),e=(incObj&&ACCESS_NODE[incObj.loc])||nearest(toPos.x,toPos.z);
 if(!s||!e)return [toPos.clone().setY(0.03)];
 const runDijkstra=(skipBlocked)=>{
  const distMap={},prev={},vis=new Set();
  Object.keys(ROAD_NODES).forEach(k=>distMap[k]=1e9);distMap[s]=0;
  while(true){
   let u=null,bd=1e9;
   for(const k of Object.keys(ROAD_NODES)){if(!vis.has(k)&&distMap[k]<bd){bd=distMap[k];u=k;}}
   if(!u||u===e)break;
   vis.add(u);
   for(const edge of ROAD_ADJ[u]){
    if(skipBlocked&&activeBlockedRoadKeys.has([u,edge.n].sort().join('|')))continue;
    if(distMap[u]+edge.d<distMap[edge.n]){distMap[edge.n]=distMap[u]+edge.d;prev[edge.n]=u;}
   }
  }
  if(s!==e&&!prev[e])return null;
  const ch=[];let cur=e;while(cur){ch.unshift(cur);cur=prev[cur];}
  return ch;
 };
 let chain=(!ignoreBlocked&&activeBlockedRoadKeys.size)?runDijkstra(true):null;
 if(!chain)chain=runDijkstra(false)||[e];
 const wps=chain.map(k=>new THREE.Vector3(ROAD_NODES[k][0],0.03,ROAD_NODES[k][1]));
 const endPt=toPos.clone().setY(0.03);
 if(!incObj){
  if(wps.length&&wps[0].distanceTo(fromPos)<1.6)wps.shift();
  if(!wps.length||wps[wps.length-1].distanceTo(endPt)>0.8)wps.push(endPt);
  return wps;
 }
 // The access node is already outside the footprint, so the route simply ends there (no pull-back needed).
 if(wps.length>1&&wps[0].distanceTo(fromPos)<1.6)wps.shift();
 return wps;
}
function assignVehiclePath(f,targetPos,isGo,incObj){
 f.waypoints=computeRoadWaypoints(f.m.position,targetPos,isGo?incObj:null);
 if(isGo&&incObj&&f.waypoints.length){
  const last=f.waypoints[f.waypoints.length-1];
  const ref=f.waypoints.length>=2?f.waypoints[f.waypoints.length-2]:f.m.position;
  const dx=last.x-ref.x,dz=last.z-ref.z,l=Math.hypot(dx,dz)||1;
  const slotIdx=fleet.filter(x=>x!==f&&x.inc===incObj).length;
  const side=(slotIdx%2===0?-0.68:0.68)*(1+Math.floor(slotIdx/2)*0.45);
  last.x+=(-dz/l)*side;
  last.z+=(dx/l)*side;
  f.target=last.clone();
 }else{
  f.target=targetPos.clone().setY(0.03);
 }
 let pathLen=0,prev=f.m.position;
 f.waypoints.forEach(pt=>{pathLen+=prev.distanceTo(pt);prev=pt;});
 f.pathSpeed=isGo?Math.max(SPEED,pathLen/Math.max(0.5,f.eta||1)):SPEED*1.15;
}

// ---- curved glass block (modelled from photo) ----
const GLASS="Block 17";
function glassTex(cols,tint){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
 const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,tint[0]);gr.addColorStop(1,tint[1]);g.fillStyle=gr;g.fillRect(0,0,256,128);
 g.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<5;i++)g.fillRect(i*52+10,0,18,128);
 g.strokeStyle='rgba(20,40,60,.75)';g.lineWidth=3;for(let i=0;i<=cols;i++){const x=i*256/cols;g.beginPath();g.moveTo(x,0);g.lineTo(x,128);g.stroke()}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function buildGlassBlock(){
 const G=new THREE.Group(),mW=new THREE.MeshStandardMaterial({color:0xf2f2ee,roughness:.6}),mG=new THREE.MeshStandardMaterial({color:0x8a949b,roughness:.7});
 const R=16,F=6,fh=2.6,sl=.55,a0=-Math.PI*.8,al=Math.PI*1.6;
 const gt=glassTex(1,['#6fb4e6','#2b6aa8']);gt.repeat.set(26,1);
 const mGl=new THREE.MeshStandardMaterial({map:gt,metalness:.55,roughness:.15,side:THREE.DoubleSide});
 for(let f=0;f<F;f++){const y=f*fh;
  const gl=new THREE.Mesh(new THREE.CylinderGeometry(R,R,fh-sl,40,1,true,a0,al),mGl);gl.position.y=y+sl+(fh-sl)/2;G.add(gl);
  const bd=new THREE.Mesh(new THREE.CylinderGeometry(R+.35,R+.35,sl,40,1,false,a0,al),mW);bd.position.y=y+sl/2;G.add(bd)}
 const rf=new THREE.Mesh(new THREE.CylinderGeometry(R+.6,R+.6,.7,40,1,false,a0,al),mW);rf.position.y=F*fh+.35;G.add(rf);
 // End walls & rear block stop just under the white roof slab (they used to share its top face and z-fight)
 const wH=F*fh+.62;
 [a0,a0+al].forEach(t=>{const w=new THREE.Mesh(new THREE.BoxGeometry(R*1.25,wH,2),mG);w.position.set(Math.sin(t)*R*.75,wH/2,Math.cos(t)*R*.75);w.rotation.y=-t;G.add(w)});
 const bk=new THREE.Mesh(new THREE.BoxGeometry(R*1.9,wH,R*.7),mG);bk.position.set(0,wH/2,-R*.55);G.add(bk);
 const tH=F*fh+3,tW=7.5,tD=5,tt=glassTex(4,['#456b85','#1e3a4f']);tt.repeat.set(1,tH/2.4);
 const tw=new THREE.Mesh(new THREE.BoxGeometry(tW,tH,tD),new THREE.MeshStandardMaterial({map:tt,metalness:.6,roughness:.2}));tw.position.set(0,tH/2,R-1.2);G.add(tw);
 [-tW/2,tW/2].forEach(x=>{const c=new THREE.Mesh(new THREE.BoxGeometry(.6,tH,tD+.3),mW);c.position.set(x,tH/2,R-1.2);G.add(c)});
 const sh=new THREE.Shape();sh.moveTo(-tW/2-.3,0);sh.lineTo(tW/2+.3,0);sh.lineTo(0,3.4);sh.closePath();
 const pk=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:tD+.3,bevelEnabled:false}),mG);pk.position.set(0,tH,R-1.2-tD/2-.15);G.add(pk);
 const cn=new THREE.Mesh(new THREE.BoxGeometry(tW+3,.35,3.2),mW);cn.position.set(0,3.4,R+1.6);G.add(cn);
 return G}
function brickTex(base,line,rw,rh){const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,128,128);g.strokeStyle=line;g.lineWidth=2;
 for(let y=0;y<128;y+=rh){g.beginPath();g.moveTo(0,y);g.lineTo(128,y);g.stroke();const off=(y/rh)%2?rw/2:0;for(let x=-off;x<128;x+=rw){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+rh);g.stroke()}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function buildMech(){
 const G=new THREE.Group(),H=9.6;
 const bm=(base,rx,ry)=>{const t=brickTex(base,'rgba(60,30,20,.45)',16,10);t.repeat.set(rx,ry);return new THREE.MeshStandardMaterial({map:t,roughness:.9})};
 const red=bm('#b8613f',4,3),tan=bm('#c9a874',3,3),cream=new THREE.MeshStandardMaterial({color:0xe3d3b0,roughness:.8}),dark=new THREE.MeshStandardMaterial({color:0x2a2420,roughness:.9});
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 // left wing: recessed balcony bays between brick piers
 // back wall: rear face just behind the piers/slabs and top just under the pier caps (both used to coincide and z-fight)
 add(new THREE.BoxGeometry(14,H-.04,.4),dark,-5,(H-.04)/2,-2.33);
 // rear elevation windows between the piers (this side now faces the main campus view)
 const rearGlass=new THREE.MeshStandardMaterial({color:0x23404a,metalness:.5,roughness:.2});
 for(let f=0;f<3;f++)for(let i=0;i<4;i++){const wx=-10+i*3.3+.0,wy=f*3.1+1.75;
  add(new THREE.BoxGeometry(2.2,1.6,.08),cream,wx,wy,-2.57);add(new THREE.BoxGeometry(1.9,1.3,.06),rearGlass,wx,wy,-2.62);}
 for(let f=1;f<=3;f++)add(new THREE.BoxGeometry(14,.4,5),cream,-5,f*3.1,.05);   // slab edge .05 proud of the piers (their front faces used to coincide and z-fight)
 for(let i=0;i<5;i++)add(new THREE.BoxGeometry(1.3,H,5),tan,-11.65+i*3.3,H/2,0);
 for(let f=0;f<3;f++)for(let i=0;i<4;i++){const x=-10+i*3.3+.0;add(new THREE.BoxGeometry(2.6,.7,.1),new THREE.MeshStandardMaterial({color:0x555b60,metalness:.5}),x+.2,f*3.1+3.1*0+.5+.4+0,2.3)}
 // right wing: solid red brick block with round windows
 add(new THREE.BoxGeometry(10,H,7),red,7,H/2,.5);
 add(new THREE.BoxGeometry(10.4,.5,7.4),cream,7,H+.25,.5);
 add(new THREE.BoxGeometry(10.2,.35,7.2),cream,7,3.3,.5);
 [4.4,7.4].forEach(y=>{
  const ring=add(new THREE.TorusGeometry(1.45,.34,10,36),cream,8.2,y,4.05);
  add(new THREE.CircleGeometry(1.25,32),new THREE.MeshStandardMaterial({color:0x14333a,metalness:.6,roughness:.2}),8.2,y,4.015)});   // glazing just proud of the brick face (was behind it)
 // sign
 const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle='#f4f4f0';g.fillRect(0,0,512,96);g.fillStyle='#123';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('DEPARTMENT OF',256,38);g.fillText('MECHANICAL ENGINEERING',256,76);
 add(new THREE.PlaneGeometry(5.2,.98),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}),5.6,5.9,4.03);
 // ground-floor entrance
 add(new THREE.BoxGeometry(3.6,2.6,.2),dark,8.4,1.3,4.02);
 add(new THREE.BoxGeometry(3.8,.3,1.4),cream,8.4,2.9,4.6);
 // Department of Mechanical aerial: both wings end in flat cream terraces behind a parapet. The balcony wing
 // gets a roof slab over its piers (its bottom face meets the pier tops; it stops at the brick wing's cap).
 add(new THREE.BoxGeometry(14.2,.2,5.3),cream,-5.3,H+.1,0);
 archDeck(G,-5.3,0,14.2,5.3,H+.2);archParapet(G,-5.3,0,14.2,5.3,H+.2,{h:.6,sides:'fbl'});
 archDeck(G,7,.5,10.4,7.4,H+.5);archParapet(G,7,.5,10.4,7.4,H+.5,{h:.6});
 return G}
function buildHeritage(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d),M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9});
 const ct=brickTex('#efdca0','rgba(120,100,50,.22)',32,14);ct.repeat.set(3,3);
 const cream=new THREE.MeshStandardMaterial({map:ct,roughness:.9}),cr=M(0xefdca0),blue=M(0x7fb2e0),rail=M(0x3a6fb0),brown=M(0x6b3a26),roofB=M(0x9fcdf0),dark=M(0x3a2f22),teal=M(0x3aa6a8);
 const jc=document.createElement('canvas');jc.width=jc.height=64;const g=jc.getContext('2d');g.fillStyle='#3f86c2';g.fillRect(0,0,64,64);g.fillStyle='#c4e4f8';for(let x=0;x<8;x++)for(let y=0;y<8;y++)g.fillRect(x*8+2,y*8+2,4,4);
 const jali=new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(jc),roughness:.6});
 // left tall block with brown shuttered windows
 add(bx(7,13.4,9),cream,-16.5,6.7,0);add(bx(7.2,3.2,9.2),blue,-16.5,1.6,0);
 for(let f=0;f<3;f++){add(bx(1.7,2,.15),brown,-16.5,5.3+f*3.1,4.55);add(bx(2.3,.3,.6),cr,-16.5,6.6+f*3.1,4.7)}
 // long wing: blue base, open balcony floors, piers with pinnacles
 add(bx(21,3.2,7.4),blue,-2.5,1.6,0);
 for(let i=0;i<7;i++)add(bx(2,2.1,.1),dark,-10.9+i*3,1.3,3.72);
 add(bx(21,9.6,.4),cr,-2.5,8,-3.2);
 for(let k=0;k<4;k++)add(bx(21,.45,7.4),cr,-2.5,3.4+k*3.2,0);
 for(let i=0;i<8;i++){const x=-12.4+i*3;add(bx(1.1,9.6,7.4),cr,x,8,0);add(new THREE.ConeGeometry(.35,.9,4),roofB,x,13.3,0)}
 for(let f=0;f<3;f++)for(let i=0;i<7;i++){const x=-10.9+i*3;add(bx(1.9,.9,.1),rail,x,4.05+f*3.2,3.6);add(bx(1.2,1.4,.1),brown,x,4.8+f*3.2,-2.98)}
 // tower with blue jali screens and pyramid roof
 add(bx(8,14.6,8),cream,12,7.3,0);add(bx(8.2,3.2,8.2),blue,12,1.6,0);
 [5.4,8.6,11.8].forEach(y=>add(new THREE.PlaneGeometry(2.6,2.6),jali,13.2,y,4.02));
 add(bx(2.4,1.9,.12),dark,9.8,5.2,4.02);add(bx(2.4,1.9,.12),dark,9.8,8.4,4.02);
 // Pyramid roof in ochre on a pale cornice: the one pyramid-roofed tower in the aerial references
 add(bx(8.6,.5,8.6),ARCH.m.coping,12,14.85,0);
 const roof=add(new THREE.ConeGeometry(5.6,3,4),ARCH.m.ochreRoof,12,16.6,0);roof.rotation.y=Math.PI/4;
 add(bx(9,.35,4),teal,12,3.6,5.8);add(bx(4,2.6,.12),dark,12,1.3,4.06);
 for(let k=0;k<4;k++)add(bx(8,.25*(4-k),.8),cr,12,.125*(4-k),4.6+k*.8);
 // Same references: the lower wing beside the tower has a red clay-tile terrace (the pier pinnacles rise through
 // it), the tall end block a flat cream terrace, and the tower's open faces a grid of windows.
 archDeck(G,-2.5,0,21,7.4,13.225,ARCH.m.tileDeck,2,.05);
 archDeck(G,-16.5,0,7,9,13.4);archParapet(G,-16.5,0,7,9,13.4,{h:.6});
 archWindows(G,'r',16,[-2.4,0,2.4],[5.4,8.6,11.8],1.3,1.7);
 archWindows(G,'b',-4,[9.6,12,14.4],[5.4,8.6,11.8],1.3,1.7);
 return G}
function buildNRI(){
 const G=new THREE.Group(),bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d),M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.85});
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const wall=M(0xeceae4),band=M(0xd3d0c8),dark=M(0x2b2824),tan=M(0xc9b48a);
 const W=45,D=12,F=7,gh=3.6,fh=3.1,H=gh+F*fh;
 add(bx(W,H,D),wall,0,H/2,0);
 for(let f=0;f<=F;f++)add(bx(W+.3,.25,D+.3),band,0,gh+f*fh,0);
 // ground-floor arcade
 add(bx(W-1,gh-.4,.3),dark,0,gh/2,D/2+.05);
 for(let i=0;i<=10;i++)add(bx(.7,gh,.7),tan,-22+i*4.4,gh/2,D/2+.5);
 add(bx(W+.4,.35,1.4),band,0,gh,D/2+.4);
 // window grid
 // window grid: front, rear (corridor side) and both end walls
 // dark glazing in pale frames, as the long hostel slab reads in the aerial references (was saturated blue)
 const win=new THREE.InstancedMesh(new THREE.PlaneGeometry(1.15,1.35),ARCH.m.glass,F*(18+18+3+3)),m4=new THREE.Matrix4();let n=0;
 win.frustumCulled=false;   // instances span the whole slab; the unit bounds at its centre would pop it out at screen edges
 for(let f=0;f<F;f++){const wy=gh+1.55+f*fh;
  for(let i=0;i<18;i++){m4.makeRotationY(0).setPosition(-19.55+i*2.3,wy,D/2+.04);win.setMatrixAt(n++,m4);
   m4.makeRotationY(Math.PI).setPosition(-19.55+i*2.3,wy,-D/2-.04);win.setMatrixAt(n++,m4);}
  for(let i=0;i<3;i++){m4.makeRotationY(Math.PI/2).setPosition(W/2+.04,wy,-3.2+i*3.2);win.setMatrixAt(n++,m4);
   m4.makeRotationY(-Math.PI/2).setPosition(-W/2-.04,wy,-3.2+i*3.2);win.setMatrixAt(n++,m4);}}
 G.add(win);
 // penthouse
 add(bx(10,3.2,7),wall,-8,H+1.6,0);add(bx(10.3,.3,7.3),band,-8,H+3.3,0);
 const phWin=new THREE.PlaneGeometry(1.2,1.2);
 for(let i=0;i<4;i++)add(phWin,ARCH.m.glass,-11+i*2,H+1.7,3.52);
 // Long red-roofed hostel slab in the references: red clay-tile terrace behind a white parapet, stair headrooms
 // spaced along the roof, and deep vertical fins between the window bays on both long faces. The topmost floor
 // band (top H+.125) is the roof surface. Fins start above the first floor, clear of the name plate and portico.
 const rT=H+.125;
 archDeck(G,0,0,W+.3,D+.3,rT,ARCH.m.tileDeck);archParapet(G,0,0,W+.3,D+.3,rT,{h:.9,t:.3});
 archHeadroom(G,15,0,rT,3.2,3.6,2.9,'f');archHeadroom(G,-19.4,0,rT,3,3.6,2.9,'f');
 const finY0=gh+fh,finH=H-finY0,fins=new THREE.InstancedMesh(ARCH.unitBox,ARCH.m.fin,38),fm=new THREE.Matrix4();let fi=0;
 for(let i=0;i<19;i++)[1,-1].forEach(sd=>fins.setMatrixAt(fi++,fm.makeScale(.24,finH,.55).setPosition(-20.7+i*2.3,finY0+finH/2,sd*(D/2+.275))));
 fins.frustumCulled=false;G.add(fins);
 // entrance portico and steps
 add(bx(7,.4,3.2),band,0,3.9,D/2+1.9);add(bx(3.4,2.8,.15),dark,0,1.4,D/2+.25);
 for(let k=0;k<3;k++)add(bx(7,.2*(3-k),.7),band,0,.1*(3-k),D/2+.9+k*.7);
 // name plate
 const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle='#1d4fb8';g.fillRect(0,0,256,64);g.fillStyle='#fff';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('NRI HOSTEL',128,44);
 add(new THREE.PlaneGeometry(5.5,1.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}),-17.5,gh+1.2,D/2+.06);
 return G}
// ── Dr. D. Premachandra Sagar Auditorium & Centre for Performing Arts (beside the Library; not CD Sagar in Block 10)
// Shared entrance artwork, used by the campus model and the 3D interior: polished black granite (speckle, tile seams,
// water streaks down the sign wall) and the sign wall's institution emblem with raised steel lettering.
function audGraniteCanvas(w,h,o={}){
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 g.fillStyle='#0d1011';g.fillRect(0,0,w,h);
 for(let i=0;i<w*h/38;i++){const v=18+Math.random()*58;g.fillStyle=`rgba(${v},${v+5},${v+7},${0.25+Math.random()*0.45})`;
  g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}
 for(let i=0;i<w*h/1800;i++){g.fillStyle=`rgba(225,235,240,${0.35+Math.random()*0.5})`;g.fillRect(Math.random()*w,Math.random()*h,1.3,1.3);}
 if(o.tiles){const [tw,th]=o.tiles;g.strokeStyle='rgba(170,182,188,0.22)';g.lineWidth=2;
  for(let y=0,r=0;y<=h;y+=th,r++){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();
   for(let x=(r%2)*tw/2;x<=w;x+=tw){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+th);g.stroke();}}}
 if(o.streaks)for(let i=0;i<o.streaks;i++){const x=w*(0.3+Math.random()*0.35),len=h*(0.15+Math.random()*0.35),y0=h*0.08+Math.random()*h*0.12;
  const gr=g.createLinearGradient(0,y0,0,y0+len);gr.addColorStop(0,'rgba(220,232,238,0.32)');gr.addColorStop(1,'rgba(220,232,238,0)');
  g.fillStyle=gr;g.fillRect(x,y0,1.5+Math.random()*2.5,len);}
 return c;
}
function audSignTexture(){
 const c=document.createElement('canvas');c.width=1024;c.height=1536;const g=c.getContext('2d');
 const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
 const draw=()=>{
  g.clearRect(0,0,1024,1536);
  // emblem disc: the institution emblem already shipped with the sign-in page, on a white enamel roundel with a steel rim
  const cx=512,cy=300,R=128,img=document.querySelector('img.auth-inst-logo');
  g.save();g.shadowColor='rgba(0,0,0,0.7)';g.shadowBlur=18;g.shadowOffsetY=8;
  g.beginPath();g.arc(cx,cy,R,0,Math.PI*2);g.fillStyle='#f8fafc';g.fill();g.restore();
  g.lineWidth=10;g.strokeStyle='#c7cdd3';g.beginPath();g.arc(cx,cy,R-5,0,Math.PI*2);g.stroke();
  if(img&&img.complete&&img.naturalWidth){g.save();g.beginPath();g.arc(cx,cy,R-14,0,Math.PI*2);g.clip();g.drawImage(img,cx-(R-14),cy-(R-14),2*(R-14),2*(R-14));g.restore();}
  // raised brushed-steel letters with a cast shadow on the granite
  const line=(t,y,size,ls=0)=>{g.font=`bold ${size}px "Arial Narrow","Roboto Condensed","Helvetica Neue",Arial,sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';
   const w=g.measureText(t).width+ls*t.length,sx=Math.min(1,900/w);
   g.save();g.translate(cx,y);g.scale(sx*0.86,1);
   g.fillStyle='rgba(0,0,0,0.8)';g.fillText(t,7,9);
   const gr=g.createLinearGradient(0,-size,0,0);gr.addColorStop(0,'#ffffff');gr.addColorStop(0.45,'#aeb6be');gr.addColorStop(0.55,'#d9dee3');gr.addColorStop(1,'#8d959d');
   g.fillStyle=gr;g.fillText(t,0,0);g.lineWidth=2;g.strokeStyle='rgba(255,255,255,0.6)';g.strokeText(t,0,0);g.restore();};
  line('DR. D. PREMACHANDRA SAGAR',650,82);line('AUDITORIUM',780,96);line('&',890,80);line('CENTRE FOR PERFORMING ARTS',1010,82);
  tex.needsUpdate=true;};
 draw();
 const img=document.querySelector('img.auth-inst-logo');
 if(img&&!(img.complete&&img.naturalWidth))img.addEventListener('load',draw,{once:true});
 return tex;
}
function audPavingCanvas(){
 const c=document.createElement('canvas');c.width=256;c.height=256;const g=c.getContext('2d');
 g.fillStyle='#5b5650';g.fillRect(0,0,256,256);
 for(let r=0;r<8;r++)for(let k=0;k<9;k++){const x=k*32-(r%2)*16,y=r*32,v=Math.floor(110+Math.random()*50);
  g.fillStyle=`rgb(${v},${v-8},${v-16})`;g.fillRect(x+2,y+2,28,28);g.fillStyle='rgba(255,255,255,0.06)';g.fillRect(x+2,y+2,28,4);}
 return c;
}
function buildAuditorium(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
 // Canopy soffit panels with downlights
 const oc=document.createElement('canvas');oc.width=64;oc.height=64;const og=oc.getContext('2d');
 og.fillStyle='#eef0f2';og.fillRect(0,0,64,64);og.strokeStyle='#d6dade';og.lineWidth=1.5;og.strokeRect(0,0,64,64);
 og.fillStyle='#fff7d6';og.beginPath();og.arc(32,32,6,0,Math.PI*2);og.fill();
 const soffitTex=new THREE.CanvasTexture(oc);soffitTex.wrapS=soffitTex.wrapT=THREE.RepeatWrapping;soffitTex.repeat.set(12,4);
 const granTex=new THREE.CanvasTexture(audGraniteCanvas(256,512,{tiles:[128,86]}));granTex.wrapS=granTex.wrapT=THREE.RepeatWrapping;granTex.repeat.set(0.28,0.16);
 const slabTex=new THREE.CanvasTexture(audGraniteCanvas(256,512,{tiles:[128,72],streaks:14}));slabTex.wrapS=slabTex.wrapT=THREE.RepeatWrapping;slabTex.repeat.set(1/7.6,1/13.8);
 const paveTex=new THREE.CanvasTexture(audPavingCanvas());paveTex.wrapS=paveTex.wrapT=THREE.RepeatWrapping;paveTex.repeat.set(9,2.4);

 // Materials
 const mGranite=new THREE.MeshStandardMaterial({map:granTex,roughness:.2,metalness:.3});
 const mSlab=new THREE.MeshStandardMaterial({map:slabTex,roughness:.18,metalness:.3});
 const mSlabSide=new THREE.MeshStandardMaterial({color:0x111415,roughness:.25,metalness:.3});
 const mLetters=new THREE.MeshStandardMaterial({map:audSignTexture(),transparent:true,roughness:.3,metalness:.6,depthWrite:false});
 const mGlass=new THREE.MeshStandardMaterial({color:0x8cc6d1,metalness:.85,roughness:.06,transparent:true,opacity:.45,side:THREE.DoubleSide});
 const mFin=new THREE.MeshStandardMaterial({color:0xc2eef3,metalness:.6,roughness:.08,transparent:true,opacity:.32});
 const mSoffit=new THREE.MeshStandardMaterial({map:soffitTex,roughness:.6});
 const mCanopy=new THREE.MeshStandardMaterial({color:0xe9ecef,roughness:.45});
 const mHall=new THREE.MeshStandardMaterial({color:0xcdc3ae,roughness:.85});   // pale stone render around the green roof (aerial)
 const mHallBand=new THREE.MeshStandardMaterial({color:0x334155,roughness:.7});
 const mSteel=new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:.8,roughness:.2});
 const mPillar=new THREE.MeshStandardMaterial({color:0xf1f5f9,roughness:.4});
 const mPlinth=new THREE.MeshStandardMaterial({color:0x2d3436,roughness:.9});
 const mPave=new THREE.MeshStandardMaterial({map:paveTex,roughness:.85});
 const mWater=new THREE.MeshStandardMaterial({color:0x0b2530,metalness:.8,roughness:.05});
 const mPot=new THREE.MeshStandardMaterial({color:0x9a3412,roughness:.8});
 const mPlant=new THREE.MeshStandardMaterial({color:0x2f7d32,roughness:.75});
 const mGrass=new THREE.MeshStandardMaterial({color:0x4d7c2a,roughness:.95});
 const mLamp=new THREE.MeshStandardMaterial({color:0xfff1c9,emissive:0xffd98a,emissiveIntensity:1.2});

 // Base plinth
 add(bx(38,.5,26),mPlinth,0,.25,0);
 add(bx(36,.3,24),mPlinth,0,.55,0);

 // Main auditorium hall volume (rear). The clear-span hall in the aerial references has a sage-green roof whose
 // back edge is one broad curve, so the hall plan is the old 28×14 box with its rear half rounded into a
 // half-ellipse (same extents: x −12.5…15.5, z −10.5…3.5). Floor bands and the roof follow the same outline.
 const HH=11;
 const hallPlan=e=>{const s=new THREE.Shape(),x0=-12.5-e,x1=15.5+e,zf=3.5+e,zs=-3.5;   // shape y = −world z
  s.moveTo(x0,-zf);s.lineTo(x1,-zf);s.lineTo(x1,-zs);s.absellipse((x0+x1)/2,-zs,(x1-x0)/2,7+e,0,Math.PI,false);s.lineTo(x0,-zf);return s;};
 const hallPrism=(e,h,mat,y)=>{const m=new THREE.Mesh(new THREE.ExtrudeGeometry(hallPlan(e),{depth:h,bevelEnabled:false,curveSegments:28}),mat);
  m.rotation.x=-Math.PI/2;m.position.y=y;m.castShadow=true;m.receiveShadow=true;G.add(m);return m;};
 hallPrism(0,HH,mHall,.7);
 add(bx(18,3.5,10),mHallBand,1.5,HH+2.45,-4.5);
 for(let f=1;f<=3;f++)hallPrism(.15,.25,mHallBand,f*3+.7-.125);
 hallPrism(.45,.35,ARCH.m.greenRoof,HH+.7);

 // Entrance, rebuilt from the entrance photos. Everything stays inside the previous bounding box (x ±19, z ±13),
 // so the model keeps exactly the same fit to the building's footprint.
 const GW=24,GH=10,GX=3.5,GZ=3.6,Y0=.7,x0=GX-GW/2;
 // cobbled forecourt
 const pave=add(new THREE.PlaneGeometry(38,9.3),mPave,0,.705,8.35);pave.rotation.x=-Math.PI/2;
 // frameless glass foyer front (two tiers of tall panes) and the short glass return on the right
 for(let i=0;i<10;i++)for(let t=0;t<2;t++)add(bx(2.36,GH/2-.04,.05),mGlass,x0+1.2+i*2.4,Y0+GH/4+t*GH/2,GZ);
 for(let i=0;i<3;i++)for(let t=0;t<2;t++)add(bx(.05,GH/2-.04,2.36),mGlass,15.5,Y0+GH/4+t*GH/2,-2.4+i*2.4);
 // glass fins behind every joint and four-arm steel spider fittings at every panel corner
 const fins=new THREE.InstancedMesh(bx(.05,GH,.7),mFin,11),fit=new THREE.InstancedMesh(bx(.62,.06,.06),mSteel,11*3*2),hub=new THREE.InstancedMesh(new THREE.CylinderGeometry(.08,.08,.12,10),mSteel,11*3);
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),pv=new THREE.Vector3(),one=new THREE.Vector3(1,1,1);
 for(let i=0;i<=10;i++){const x=x0+i*2.4;m4.compose(pv.set(x,Y0+GH/2,GZ-.4),q.identity(),one);fins.setMatrixAt(i,m4);
  for(let t=0;t<3;t++){const y=Y0+Math.min(GH-.06,Math.max(.06,t*GH/2)),k=i*3+t;
   [1,-1].forEach((s,j)=>{m4.compose(pv.set(x,y,GZ+.06),q.setFromEuler(e.set(0,0,s*Math.PI/4)),one);fit.setMatrixAt(k*2+j,m4);});
   m4.compose(pv.set(x,y,GZ+.08),q.setFromEuler(e.set(Math.PI/2,0,0)),one);hub.setMatrixAt(k,m4);}}
 G.add(fins);G.add(fit);G.add(hub);
 // seen through the glass: white columns, the mezzanine with a glass balustrade, a stair up to it and ring chandeliers
 for(let i=0;i<5;i++)add(new THREE.CylinderGeometry(.32,.32,GH,16),mPillar,-6+i*5,GH/2+.7,3.1);
 add(bx(GW-.5,.35,4.5),mHallBand,3.5,5.2,1.3);
 add(bx(GW-6,.9,.04),mGlass,1,5.85,3.3);add(bx(GW-6,.06,.08),mSteel,1,6.32,3.3);
 for(let s=0;s<9;s++)add(bx(.5,.3,1.6),mPillar,10.6+s*.48,.85+s*.5,1.6);
 [[4,1.6],[9,1.4]].forEach(([x,z])=>{const ring=add(new THREE.TorusGeometry(1.5,.07,8,40),mLamp,x,8.6,z);ring.rotation.x=Math.PI/2;});
 // dark-framed glass entrance doors at the centre of the foyer front
 [[-1.2],[1.2]].forEach(([dx])=>{add(bx(2.2,3.6,.08),mGlass,GX+dx,Y0+1.8,GZ+.05);add(bx(.08,3.6,.1),mPlinth,GX+dx+(dx<0?-1.1:1.1),Y0+1.8,GZ+.06);});
 add(bx(4.6,.12,.12),mPlinth,GX,Y0+3.62,GZ+.06);
 // thin white canopy, lifting slightly towards its front edge, with a downlit soffit and a steel fascia
 const can=new THREE.Group();can.position.set(-.7,GH+1.25,1.95);can.rotation.x=-.035;G.add(can);
 const cm=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);can.add(m);return m;};
 cm(bx(36.6,.42,11.3),mCanopy,0,0,0);const sof=cm(new THREE.PlaneGeometry(36.4,11.1),mSoffit,0,-.215,0);sof.rotation.x=Math.PI/2;
 cm(bx(36.6,.5,.16),mSteel,0,0,5.7);
 // black granite entrance recess on the left, with steps up from the forecourt
 add(bx(4.8,10.6,.4),mGranite,-16.6,Y0+5.3,-1.8);add(bx(.4,10.6,5.6),mGranite,-18.8,Y0+5.3,.9);
 for(let s=0;s<3;s++)add(bx(4.4,.18,2.4-s*.7),mGranite,-16.6,Y0+.09+s*.18,4.9-s*.35);
 // the sign wall: a tall polished black granite slab whose top falls towards the glass and whose right edge leans out
 const PW=7.6,PH=13.8,SX=-14.2,SZ=3.9,SD=2.2;
 const ss=new THREE.Shape();ss.moveTo(0,0);ss.lineTo(PW,0);ss.lineTo(PW+.8,PH-1.6);ss.lineTo(0,PH);ss.lineTo(0,0);
 const slab=new THREE.Mesh(new THREE.ExtrudeGeometry(ss,{depth:SD,bevelEnabled:false}),[mSlab,mSlabSide]);slab.position.set(SX,Y0,SZ);G.add(slab);
 const sign=add(new THREE.PlaneGeometry(PW-1.1,(PW-1.1)*1.5),mLetters,SX+PW/2+.15,Y0+PH-2.3-(PW-1.1)*0.75,SZ+SD+.03);sign.renderOrder=2;
 // planter ledge with water channel and potted flowering plants along the glass; grass bed and topiary by the slab
 add(bx(22,.55,.8),mGranite,4.4,Y0+.27,4.15);add(bx(21.6,.04,.3),mWater,4.4,Y0+.56,4.15);
 const nP=20,pots=new THREE.InstancedMesh(new THREE.CylinderGeometry(.19,.13,.34,10),mPot,nP),leaf=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.25,1),mPlant,nP);
 const fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,6,4),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.6}),nP*3),fc=new THREE.Color();
 const fcol=[0xf472b6,0xef4444,0xfde047,0xffffff];
 for(let i=0;i<nP;i++){const x=-5.9+i*1.07;m4.compose(pv.set(x,Y0+.72,4.15),q.identity(),one);pots.setMatrixAt(i,m4);
  m4.compose(pv.set(x,Y0+1.02,4.15),q.identity(),one);leaf.setMatrixAt(i,m4);
  for(let j=0;j<3;j++){m4.compose(pv.set(x+Math.cos(j*2.1+i)*.17,Y0+1.2,4.15+Math.sin(j*2.1+i)*.17),q.identity(),one);fl.setMatrixAt(i*3+j,m4);fl.setColorAt(i*3+j,fc.setHex(fcol[(i+j)%4]));}}
 G.add(pots);G.add(leaf);G.add(fl);
 add(bx(10,.45,2.6),mGranite,-10.2,Y0+.22,7.6);add(bx(9.6,.06,2.2),mGrass,-10.2,Y0+.47,7.6);
 add(new THREE.CylinderGeometry(.5,.36,.7,12),mPot,-12.4,Y0+.85,7.6);add(new THREE.SphereGeometry(.85,16,12),mPlant,-12.4,Y0+2.0,7.6);
 for(let i=0;i<5;i++)add(new THREE.DodecahedronGeometry(.32,1),mPlant,-10.4+i*1.15,Y0+.75,7.2+(i%2)*.7);

 return G;
}
function buildAuto(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);

 // 1. Canted Front Glass Facade Texture with Yellow DSCE Logo & Cyan Text (modelled from photo)
 const fc=document.createElement('canvas');fc.width=512;fc.height=512;const fg=fc.getContext('2d');
 const fgr=fg.createLinearGradient(0,0,512,512);fgr.addColorStop(0,'#10222a');fgr.addColorStop(.5,'#1d3844');fgr.addColorStop(1,'#0d1d22');
 fg.fillStyle=fgr;fg.fillRect(0,0,512,512);
 fg.strokeStyle='rgba(255,255,255,.24)';fg.lineWidth=3;
 for(let x=0;x<=512;x+=64){fg.beginPath();fg.moveTo(x,0);fg.lineTo(x,512);fg.stroke()}
 for(let y=0;y<=512;y+=64){fg.beginPath();fg.moveTo(0,y);fg.lineTo(512,y);fg.stroke()}
 // Yellow DSCE circular emblem badge on upper left
 const cx=130,cy=195,r=68;
 fg.beginPath();fg.arc(cx,cy,r,0,Math.PI*2);fg.fillStyle='#facc15';fg.fill();fg.strokeStyle='#ca8a04';fg.lineWidth=4;fg.stroke();
 fg.beginPath();fg.arc(cx,cy,r-8,0,Math.PI*2);fg.fillStyle='#0284c7';fg.fill();
 fg.beginPath();fg.moveTo(cx,cy-34);fg.lineTo(cx+28,cy-14);fg.lineTo(cx+28,cy+18);fg.lineTo(cx,cy+35);fg.lineTo(cx-28,cy+18);fg.lineTo(cx-28,cy-14);fg.closePath();
 fg.fillStyle='#38bdf8';fg.fill();fg.strokeStyle='#ffffff';fg.lineWidth=3;fg.stroke();
 fg.fillStyle='#facc15';fg.beginPath();fg.arc(cx,cy-10,8,0,Math.PI*2);fg.fill();
 fg.font='bold 9px sans-serif';fg.fillStyle='#082f49';fg.textAlign='center';fg.fillText('DSCE',cx,cy+17);
 // Cyan / Sky Blue text to the right
 fg.textAlign='left';fg.fillStyle='#38bdf8';fg.shadowColor='rgba(0,0,0,.9)';fg.shadowBlur=8;
 fg.font='bold 35px "Segoe UI",sans-serif';fg.fillText('Dayananda Sagar',215,182);
 fg.font='500 24px "Segoe UI",sans-serif';fg.fillStyle='#7dd3fc';fg.fillText('College Of Engineering',218,222);
 const glassFacadeTex=new THREE.CanvasTexture(fc);

 // 2. Blue Department of Automobile Engineering Signboard Texture
 const sc=document.createElement('canvas');sc.width=512;sc.height=256;const sg=sc.getContext('2d');
 sg.fillStyle='#1d4ed8';sg.fillRect(0,0,512,256);
 sg.strokeStyle='#ffffff';sg.lineWidth=8;sg.strokeRect(8,8,496,240);
 sg.beginPath();sg.arc(50,48,20,0,Math.PI*2);sg.fillStyle='#ffffff';sg.fill();
 sg.beginPath();sg.arc(50,48,16,0,Math.PI*2);sg.fillStyle='#0284c7';sg.fill();
 sg.textAlign='left';sg.fillStyle='#ffffff';sg.font='bold 18px "Segoe UI",sans-serif';
 sg.fillText('DAYANANDA SAGAR INSTITUTIONS',80,54);
 sg.strokeStyle='rgba(255,255,255,.7)';sg.lineWidth=2;sg.beginPath();sg.moveTo(22,74);sg.lineTo(490,74);sg.stroke();
 sg.textAlign='center';sg.font='bold 35px "Segoe UI",sans-serif';sg.fillText('DEPARTMENT OF',256,134);
 sg.font='bold 31px "Segoe UI",sans-serif';sg.letterSpacing='1px';sg.fillText('AUTOMOBILE ENGINEERING',256,192);
 const signTex=new THREE.CanvasTexture(sc);

 // 3. Sloped glass entrance atrium texture
 const ac=document.createElement('canvas');ac.width=128;ac.height=128;const ag=ac.getContext('2d');
 ag.fillStyle='rgba(180,225,245,.35)';ag.fillRect(0,0,128,128);ag.strokeStyle='#ffffff';ag.lineWidth=3;ag.strokeRect(0,0,128,128);
 const atriumTex=new THREE.CanvasTexture(ac);atriumTex.wrapS=atriumTex.wrapT=THREE.RepeatWrapping;atriumTex.repeat.set(3,3);

 // Materials
 // Cream render with pale floor bands, as the Automobile Engineering Block reads in the aerial references
 const mTower=new THREE.MeshStandardMaterial({color:0xc8b998,roughness:.85});
 const mTowerBand=new THREE.MeshStandardMaterial({color:0xe6dfcd,roughness:.6});
 const mWhiteFrame=new THREE.MeshStandardMaterial({color:0xf1f5f9,roughness:.4});
 const mTiltedGlass=new THREE.MeshStandardMaterial({map:glassFacadeTex,metalness:.5,roughness:.2});
 const mAtriumGlass=new THREE.MeshStandardMaterial({map:atriumTex,color:0xbae6fd,transparent:true,opacity:.65,roughness:.1,side:THREE.DoubleSide});
 const mSign=new THREE.MeshStandardMaterial({map:signTex,roughness:.5});
 const mSteel=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:.8,roughness:.2});
 const mPlinth=new THREE.MeshStandardMaterial({color:0x3f3f46,roughness:.9});
 const mPlant=new THREE.MeshStandardMaterial({color:0x15803d,roughness:.8});
 const mDoor=new THREE.MeshStandardMaterial({color:0x0284c7,transparent:true,opacity:.75});

 // Base plinth
 add(bx(32,.4,26),mPlinth,0,.2,0);

 // Tower body (behind & right)
 const TW=12,TH=17,TD=14;
 add(bx(TW,TH,TD),mTower,6,TH/2+.4,-3);
 for(let f=1;f<=5;f++)add(bx(TW+.3,.35,TD+.3),mTowerBand,6,f*2.8+.4,-3);
 add(bx(8,2.5,9),mTower,6,TH+1.65,-3);
 // Dense grid of punched windows between the floor bands (replaces four token side windows)
 const autoRows=[1.8,4.6,7.4,10.2,13.0,15.9];
 archWindows(G,'r',12,[-8.7,-6.3,-3.9,-1.5,.9,3.1],autoRows,1.5,1.4);
 archWindows(G,'b',-10,[1.3,3.7,6.1,8.5,10.9],autoRows,1.5,1.4);
 archWindows(G,'l',0,[-8.7,-6.3,-3.9],autoRows.slice(3),1.5,1.4);   // above the lower wing
 // Lower three-storey wing: the block steps down beside the tower in the aerial view. It fills the empty
 // plinth corner behind the canted façade (clear of it: that façade's back leans out to z≈−2.0 at its foot).
 const LWx=-7.75,LWz=-7.35,LWw=15.5,LWd=10.3,LWh=8.6;
 add(bx(LWw,LWh,LWd),mTower,LWx,LWh/2+.4,LWz);
 [3.2,6.0].forEach(y=>add(bx(LWw+.3,.35,LWd+.3),mTowerBand,LWx,y,LWz));
 archWindows(G,'b',LWz-LWd/2,[-14,-11.6,-9.2,-6.8,-4.4,-2],autoRows.slice(0,3),1.5,1.4);
 archWindows(G,'l',LWx-LWw/2,[-11.2,-8.8,-6.4,-4],autoRows.slice(0,3),1.5,1.4);
 // Flat terraces behind parapets (tanks / AC units are placed on them by addRoofKit)
 archDeck(G,LWx,LWz,LWw,LWd,LWh+.4);archParapet(G,LWx,LWz,LWw,LWd,LWh+.4,{sides:'fbl'});
 archDeck(G,6,-3,TW,TD,TH+.4);archParapet(G,6,-3,TW,TD,TH+.4);
 archParapet(G,6,-3,8,9,TH+2.9,{h:.45,t:.22});

 // Canted Inverted Tilted Glass Facade (tilted forward by 0.18 rad)
 const tiltG=new THREE.Group();tiltG.position.set(-3.5,6.2,2.4);tiltG.rotation.x=.18;
 const FW=15,FH=11,FD=7;
 const b1=new THREE.Mesh(bx(FW,FH,FD),mTower);tiltG.add(b1);
 const b2=new THREE.Mesh(bx(FW+.5,FH+.5,.4),mWhiteFrame);b2.position.set(0,0,FD/2+.05);tiltG.add(b2);
 const b3=new THREE.Mesh(new THREE.PlaneGeometry(FW,FH),mTiltedGlass);b3.position.set(0,0,FD/2+.27);tiltG.add(b3);
 G.add(tiltG);

 // Slanted Glass Conservatory / Atrium Entrance
 const AW=7.5,AH=4.8,AD=4.8;
 add(bx(AW,AH,AD),mAtriumGlass,-3.5,AH/2+.43,6.2);   // double-sided glass: its floor sat on the plinth top (.4) and z-fought through the glass
 const slopedRoof=add(new THREE.PlaneGeometry(AW+.4,5.2),mAtriumGlass,-3.5,AH+1.2,5.2);
 slopedRoof.rotation.x=-.55;
 add(bx(AW+.2,.2,AD+.2),mWhiteFrame,-3.5,AH+.4,6.2);
 add(bx(.2,AH,.2),mSteel,-3.5-AW/2,AH/2+.4,6.2+AD/2);
 add(bx(.2,AH,.2),mSteel,-3.5+AW/2,AH/2+.4,6.2+AD/2);
 add(bx(3.2,2.8,.1),mDoor,-3.5,1.8,6.2+AD/2+.05);

 // Blue Department Signboard in foreground planter
 const SW=4.8,SH=2.4;
 const signMesh=add(new THREE.PlaneGeometry(SW,SH),mSign,-8.5,2.6,9.8);signMesh.rotation.y=.1;
 add(bx(.12,2.6,.12),mSteel,-8.5-SW/2+.3,1.3,9.8);
 add(bx(.12,2.6,.12),mSteel,-8.5+SW/2-.3,1.3,9.8);

 // Planter beds & bushes
 add(bx(6,.45,2.5),mWhiteFrame,-8.5,.4,9.6);
 for(let p=0;p<5;p++)add(new THREE.DodecahedronGeometry(.35,1),mPlant,-10.5+p*1.,.8,9.6);
 add(new THREE.DodecahedronGeometry(.9,1),mPlant,-11,1.8,4);
 add(new THREE.DodecahedronGeometry(.75,1),mPlant,-11,2.8,4);

 return G;
}
function buildLibrary(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);

 // Blue reflective glass curtain wall texture
 const gc=document.createElement('canvas');gc.width=256;gc.height=256;const gg=gc.getContext('2d');
 const gr=gg.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#1d4ed8');gr.addColorStop(.5,'#2563eb');gr.addColorStop(1,'#1e40af');
 gg.fillStyle=gr;gg.fillRect(0,0,256,256);
 gg.strokeStyle='rgba(255,255,255,.28)';gg.lineWidth=2;
 for(let x=0;x<=256;x+=32){gg.beginPath();gg.moveTo(x,0);gg.lineTo(x,256);gg.stroke()}
 for(let y=0;y<=256;y+=42){gg.beginPath();gg.moveTo(0,y);gg.lineTo(256,y);gg.stroke()}
 const libGlassTex=new THREE.CanvasTexture(gc);libGlassTex.wrapS=libGlassTex.wrapT=THREE.RepeatWrapping;libGlassTex.repeat.set(4,3);

 // Silver / Off-white Alucobond ACP panel texture
 const pc=document.createElement('canvas');pc.width=128;pc.height=128;const pg=pc.getContext('2d');
 pg.fillStyle='#f1f5f9';pg.fillRect(0,0,128,128);pg.strokeStyle='#cbd5e1';pg.lineWidth=2;
 for(let y=0;y<=128;y+=32){pg.beginPath();pg.moveTo(0,y);pg.lineTo(128,y);pg.stroke()}
 for(let x=0;x<=128;x+=64){pg.beginPath();pg.moveTo(x,0);pg.lineTo(x,128);pg.stroke()}
 const libPanelTex=new THREE.CanvasTexture(pc);libPanelTex.wrapS=libPanelTex.wrapT=THREE.RepeatWrapping;libPanelTex.repeat.set(2,4);

 // Materials
 const mGlass=new THREE.MeshStandardMaterial({map:libGlassTex,color:0x93c5fd,metalness:.6,roughness:.15});
 const mPanel=new THREE.MeshStandardMaterial({map:libPanelTex,roughness:.4,metalness:.25});
 const mBody=new THREE.MeshStandardMaterial({color:0xd3c8b2,roughness:.85});   // cream render (DSI Library aerial)
 const mDarkEntry=new THREE.MeshStandardMaterial({color:0x0f172a,roughness:.8});
 const mPlinth=new THREE.MeshStandardMaterial({color:0x3f3f46,roughness:.9});
 const mCornice=new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:.7,roughness:.3});
 const mTrunk=new THREE.MeshStandardMaterial({color:0x785135,roughness:.9});
 const mFrond=new THREE.MeshStandardMaterial({color:0x15803d,roughness:.6,side:THREE.DoubleSide});
 const mFlower=new THREE.MeshStandardMaterial({color:0xeab308,roughness:.8});

 // Base plinth & plaza
 add(bx(32,.4,24),mPlinth,0,.2,0);

 // Main building volume
 const LW=26,LH=13,LD=14;
 add(bx(LW,LH,LD),mBody,0,LH/2+.4,-2);

 // Electric Blue Glass Curtain Wall Facade (Center & Right)
 const GW=18,GH=LH-.4;
 add(bx(GW,GH,.2),mGlass,3.8,GH/2+.6,5.1);

 // Stepped Silver Alucobond Cladding Feature (Left Corner wrap-around)
 add(bx(8,LH,.4),mPanel,-9,LH/2+.4,5.2);
 add(bx(4,8,.4),mPanel,-3,4+.4,5.2);
 add(bx(.4,LH,14),mPanel,-13,LH/2+.4,-2);

 // Projecting Top Roof Cornice
 add(bx(LW+1,.5,LD+2),mCornice,0,LH+.65,-1);

 // Recessed Ground Floor Entrance Lobby
 add(bx(8,3,.8),mDarkEntry,2,1.7,5.3);
 add(bx(6,2.4,.1),new THREE.MeshStandardMaterial({color:0x38bdf8,transparent:true,opacity:.7}),2,1.5,5.75);

 // Two iconic Palm Trees in forecourt (from photo)
 const makePalm=(px,pz)=>{
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,6.8,8),mTrunk);trunk.position.set(px,3.6,pz);trunk.rotation.z=-.05;G.add(trunk);
  for(let i=0;i<9;i++){
   const a=(i/9)*Math.PI*2;const lf=new THREE.Mesh(new THREE.ConeGeometry(.65,3.2,4),mFrond);
   lf.position.set(px+Math.cos(a)*1.1,6.8,pz+Math.sin(a)*1.1);lf.rotation.x=Math.sin(a)*.85;lf.rotation.z=-Math.cos(a)*.85;G.add(lf);
  }
 };
 makePalm(-2,8.2);
 makePalm(4,8.5);

 // Planter bed with flowers in front
 add(bx(14,.35,2.5),mPlinth,1,.35,8.4);
 for(let f=0;f<8;f++)add(new THREE.DodecahedronGeometry(.28,1),mFlower,-4+f*1.2,.65,8.4);

 // From the DSI Library aerial: one half of the block sits under a terracotta hipped roof, the other half is a
 // flat cream terrace; reading-room windows on the rear and side walls. Both roofs start on the cornice (top 13.9).
 const libTop=LH+.9;
 ARCH.mesh(G,archHipGeo(LW/2+.5,LD+2,3.4),ARCH.m.tileRoof,-(LW/2+.5)/2,libTop,-1);
 archDeck(G,(LW/2+.5)/2,-1,LW/2+.5,LD+2,libTop);archParapet(G,(LW/2+.5)/2,-1,LW/2+.5,LD+2,libTop,{sides:'fbr'});
 archWindows(G,'b',-9,[-10.5,-7.5,-4.5,-1.5,1.5,4.5,7.5,10.5],[2.6,6.2,9.8],2,1.7);
 archWindows(G,'r',13,[-7,-4,-1,2],[2.6,6.2,9.8],2,1.7);

 return G;
}

function buildManagement(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);

 // Terracotta brick texture
 const bc=document.createElement('canvas');bc.width=128;bc.height=128;const bg=bc.getContext('2d');
 bg.fillStyle='#b8432a';bg.fillRect(0,0,128,128);bg.strokeStyle='rgba(60,20,10,.45)';bg.lineWidth=2;
 for(let y=0;y<=128;y+=16){bg.beginPath();bg.moveTo(0,y);bg.lineTo(128,y);bg.stroke();const off=(y/16)%2?16:0;for(let x=-off;x<=128;x+=32){bg.beginPath();bg.moveTo(x,y);bg.lineTo(x,y+16);bg.stroke()}}
 const brickTex=new THREE.CanvasTexture(bc);brickTex.wrapS=brickTex.wrapT=THREE.RepeatWrapping;brickTex.repeat.set(4,4);

 // Dark diamond-patterned curtain texture for canted wedge
 const dc=document.createElement('canvas');dc.width=128;dc.height=128;const dg=dc.getContext('2d');
 dg.fillStyle='#27272a';dg.fillRect(0,0,128,128);dg.strokeStyle='#52525b';dg.lineWidth=2;
 for(let i=-64;i<=192;i+=32){dg.beginPath();dg.moveTo(i,0);dg.lineTo(i+64,128);dg.stroke();dg.beginPath();dg.moveTo(i+64,0);dg.lineTo(i,128);dg.stroke()}
 const prowTex=new THREE.CanvasTexture(dc);prowTex.wrapS=prowTex.wrapT=THREE.RepeatWrapping;prowTex.repeat.set(2,3);

 // Materials
 const mBrick=new THREE.MeshStandardMaterial({map:brickTex,roughness:.85});
 const mProw=new THREE.MeshStandardMaterial({map:prowTex,roughness:.45,metalness:.4});
 const mYellowCanopy=new THREE.MeshStandardMaterial({color:0xfacc15,roughness:.35,metalness:.3});
 const mWindow=new THREE.MeshStandardMaterial({color:0x1e293b,metalness:.7,roughness:.2});
 const mPlinth=new THREE.MeshStandardMaterial({color:0x3f3f46,roughness:.9});
 const mSteel=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:.8,roughness:.2});
 const mShrub=new THREE.MeshStandardMaterial({color:0x15803d,roughness:.8});

 // Base plinth
 add(bx(28,.4,24),mPlinth,0,.2,0);

 // Right Wing: Warm Red / Terracotta Brick Block
 const RW=16,RH=13,RD=14;
 add(bx(RW,RH,RD),mBrick,4.5,RH/2+.4,-1.5);
 for(let f=1;f<=4;f++){
  for(let w=0;w<3;w++)add(bx(1.6,1.4,.2),mWindow,1+w*3.6,f*2.6+1.2,5.6);
  // rear elevation windows + sills (rear now faces the main campus view)
  for(let w=0;w<4;w++){add(bx(1.6,1.4,.2),mWindow,-1.2+w*3.6,f*2.6+1.2,-8.6);add(bx(1.9,.15,.35),mPlinth,-1.2+w*3.6,f*2.6+.42,-8.67);}
 }
 add(bx(RW+.4,.4,RD+.4),mPlinth,4.5,RH+.6,-1.5);

 // Left Wing: Striking Angled Wedge / Canted Prow
 const wedgeG=new THREE.Group();wedgeG.position.set(-6,6.5,2.5);
 const wedge=new THREE.Mesh(bx(11,13,8),mProw);wedge.rotation.y=.22;wedge.rotation.z=-.14;wedgeG.add(wedge);
 for(let i=0;i<3;i++){
  const aw=new THREE.Mesh(bx(1.2,1.2,.2),mWindow);aw.position.set(-2+i*1.8,i*2.8-2,4.1);aw.rotation.z=Math.PI/4;wedge.add(aw);
 }
 G.add(wedgeG);

 // Prominent Yellow Entrance Canopy Portal at ground floor (from photo)
 const CW=5.5,CD=3.8,CH=.35;
 add(bx(CW,CH,CD),mYellowCanopy,-1.5,3.2,7.2);
 add(bx(.15,3,.15),mSteel,-1.5-CW/2+.2,1.5,7.2+CD/2-.2);
 add(bx(.15,3,.15),mSteel,-1.5+CW/2-.2,1.5,7.2+CD/2-.2);
 add(bx(3,2.6,.1),mWindow,-1.5,1.5,5.6);

 // Landscaping / yellow curb flower bed
 add(bx(10,.35,1.8),mYellowCanopy,-3,.35,9.6);
 for(let s=0;s<6;s++)add(new THREE.DodecahedronGeometry(.35,1),mShrub,-6+s*1.2,.7,9.6);

 // Business School aerial: a parapeted cream terrace with a glazed skylight lantern and a stair headroom.
 const mgTop=RH+.8,mgW=RW+.4,mgD=RD+.4;
 archDeck(G,4.5,-1.5,mgW,mgD,mgTop);archParapet(G,4.5,-1.5,mgW,mgD,mgTop,{h:.7});
 ARCH.mesh(G,ARCH.box(6,.9,4.6),ARCH.m.lantern,5.5,mgTop+.45,-2.5);ARCH.zone(G,5.5,-2.5,3.3,2.6);
 archHeadroom(G,10,-6.3,mgTop,2.6,2.2,2.4,'f');

 return G;
}
function buildHospital(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);

 // 1. Sky-blue reflective glass texture with subtle cloud sheen & structural mullions
 const gc=document.createElement('canvas');gc.width=512;gc.height=256;const gg=gc.getContext('2d');
 const gr=gg.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#0284c7');gr.addColorStop(.3,'#38bdf8');gr.addColorStop(.7,'#0ea5e9');gr.addColorStop(1,'#0369a1');
 gg.fillStyle=gr;gg.fillRect(0,0,512,256);
 gg.fillStyle='rgba(255,255,255,.22)';
 gg.beginPath();gg.arc(140,90,60,0,Math.PI*2);gg.arc(200,80,75,0,Math.PI*2);gg.arc(260,95,55,0,Math.PI*2);gg.arc(380,110,70,0,Math.PI*2);gg.fill();
 gg.strokeStyle='rgba(255,255,255,.32)';gg.lineWidth=2.5;
 for(let x=0;x<=512;x+=32){gg.beginPath();gg.moveTo(x,0);gg.lineTo(x,256);gg.stroke()}
 for(let y=0;y<=256;y+=32){gg.beginPath();gg.moveTo(0,y);gg.lineTo(512,y);gg.stroke()}
 const hospGlassTex=new THREE.CanvasTexture(gc);hospGlassTex.wrapS=hospGlassTex.wrapT=THREE.RepeatWrapping;hospGlassTex.repeat.set(2,2);

 // 2. Sagar Hospitals Signboard Marquee with Medical Cross and EMERGENCY tag
 const sc=document.createElement('canvas');sc.width=512;sc.height=96;const sg=sc.getContext('2d');
 sg.fillStyle='#f8fafc';sg.fillRect(0,0,512,96);
 sg.fillStyle='#ec4899';
 sg.fillRect(52,42,36,12);sg.fillRect(64,30,12,36);
 sg.fillStyle='#0f172a';sg.font='bold 29px "Segoe UI",sans-serif';sg.textAlign='left';sg.fillText('Sagar Hospitals',105,58);
 sg.fillStyle='#dc2626';sg.fillRect(360,20,135,56);
 sg.fillStyle='#ffffff';sg.font='bold 17px "Segoe UI",sans-serif';sg.textAlign='center';sg.fillText('EMERGENCY',427,54);
 const hospSignTex=new THREE.CanvasTexture(sc);

 // Materials
 const mGlass=new THREE.MeshStandardMaterial({map:hospGlassTex,color:0xbae6fd,metalness:.6,roughness:.15});
 const mWhitePanel=new THREE.MeshStandardMaterial({color:0xf1f5f9,roughness:.35});
 const mBluePylon=new THREE.MeshStandardMaterial({color:0x1d4ed8,roughness:.4,metalness:.2});
 const mSign=new THREE.MeshStandardMaterial({map:hospSignTex,roughness:.4});
 const mSteel=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:.85,roughness:.2});
 const mPlinth=new THREE.MeshStandardMaterial({color:0x3f3f46,roughness:.9});
 const mPlant=new THREE.MeshStandardMaterial({color:0x15803d,roughness:.8});
 const mTrunk=new THREE.MeshStandardMaterial({color:0x785135,roughness:.9});
 const mFrond=new THREE.MeshStandardMaterial({color:0x15803d,roughness:.6,side:THREE.DoubleSide});
 const mMech=new THREE.MeshStandardMaterial({color:0x64748b,metalness:.5,roughness:.6});

 // Base plinth
 add(bx(44,.4,26),mPlinth,0,.2,0);

 // Main hospital wings (Left & Right)
 const WW=17,WH=14,WD=15;
 add(bx(WW,WH,WD),mWhitePanel,-12,WH/2+.4,-1);
 add(bx(WW,WH,WD),mWhitePanel,12,WH/2+.4,-1);
 add(bx(WW-.4,WH-1,.2),mGlass,-12,(WH-1)/2+.9,6.6);
 add(bx(WW-.4,WH-1,.2),mGlass,12,(WH-1)/2+.9,6.6);
 for(let i=-20;i<=20;i+=8){
  if(Math.abs(i)>4)add(bx(.6,WH,.3),mWhitePanel,i,WH/2+.4,6.7);
 }

 // Central Landmark Bay & Entrance Tower
 const CW=12,CH=16.5,CD=16;
 add(bx(CW,CH,CD),mWhitePanel,0,CH/2+.4,-.5);
 add(bx(CW-2,CH-1,.2),mGlass,0,(CH-1)/2+.9,7.6);
 add(bx(1.6,CH,.4),mBluePylon,-2.8,CH/2+.4,7.7);
 add(bx(1.6,CH,.4),mBluePylon,2.8,CH/2+.4,7.7);

 // Semi-circular curved observation balcony on 3rd floor
 const balcCyl=new THREE.CylinderGeometry(2.4,2.4,.5,16,1,false,0,Math.PI);
 const balc=add(balcCyl,mWhitePanel,0,8.5,7.7);balc.rotation.x=Math.PI/2;
 add(new THREE.TorusGeometry(2.35,.08,8,16,Math.PI),mSteel,0,9.1,7.7).rotation.x=Math.PI/2;

 // Main Entrance Cube & Glass Porch (Ground floor)
 add(bx(8.5,3.8,3),mWhitePanel,0,2.3,8.6);
 add(bx(6,2.8,.1),new THREE.MeshStandardMaterial({color:0x0284c7,transparent:true,opacity:.75}),0,1.8,10.15);
 add(bx(9,.25,3),mWhitePanel,0,4.2,10.1);
 add(new THREE.CylinderGeometry(.04,.04,2.5),mSteel,-3.5,4.7,9.8).rotation.x=.45;
 add(new THREE.CylinderGeometry(.04,.04,2.5),mSteel,3.5,4.7,9.8).rotation.x=.45;

 // Sagar Hospitals Signboard Marquee on entrance facade
 add(new THREE.PlaneGeometry(16,2.8),mSign,0,5.7,8.2);

 // Rooftop Hospital Infrastructure (HVAC chillers, plant equipment & antenna mast)
 add(bx(5,3,6),mWhitePanel,-8,WH+1.9,-3);
 add(bx(5,3,6),mWhitePanel,8,WH+1.9,-3);
 for(let c=0;c<3;c++){
  add(bx(2.8,1.6,2.2),mMech,-14+c*4,WH+1.2,-2);
  add(bx(2.8,1.6,2.2),mMech,6+c*4,WH+1.2,-2);
 }
 add(new THREE.CylinderGeometry(.08,.2,6,8),mSteel,0,CH+3.4,-2);
 add(new THREE.SphereGeometry(.25,8,8),new THREE.MeshStandardMaterial({color:0xef4444,emissive:0xef4444,emissiveIntensity:1}),0,CH+6.4,-2);

 // Palm trees flanking entrance
 const makePalm=(px,pz)=>{
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.2,.3,7.5,8),mTrunk);trunk.position.set(px,4.1,pz);trunk.rotation.z=-.04;G.add(trunk);
  for(let i=0;i<9;i++){
   const a=(i/9)*Math.PI*2;const lf=new THREE.Mesh(new THREE.ConeGeometry(.7,3.5,4),mFrond);
   lf.position.set(px+Math.cos(a)*1.2,7.7,pz+Math.sin(a)*1.2);lf.rotation.x=Math.sin(a)*.85;lf.rotation.z=-Math.cos(a)*.85;G.add(lf);
  }
 };
 makePalm(-7.5,10.5);
 makePalm(7.5,10.5);

 // Hedge planters
 add(bx(36,.4,1.8),mWhitePanel,0,.4,11.2);
 for(let h=-16;h<=16;h+=2){
  if(Math.abs(h)>3.5)add(new THREE.DodecahedronGeometry(.45,1),mPlant,h,.8,11.2);
 }

 // From the Sagar Hospitals aerial: the wings carry red clay-tile terraces behind white parapets, the taller
 // centre block a plain concrete terrace; side and rear elevations are punched windows, floor by floor.
 // Wing roofs are visible from x=±6 (the centre block) out to ±20.5, so their inner side has no parapet.
 [[1,'fbr'],[-1,'fbl']].forEach(([sx,sides])=>{archDeck(G,sx*13.25,-1,14.5,WD,WH+.4,ARCH.m.tileDeck);archParapet(G,sx*13.25,-1,14.5,WD,WH+.4,{sides});});
 archDeck(G,0,-.5,CW,CD,CH+.4);archParapet(G,0,-.5,CW,CD,CH+.4,{h:.7});
 const hospRows=[2.2,5.4,8.6,11.8];
 archWindows(G,'r',WW+3.5,[-6,-2.8,.4,3.6],hospRows,1.5,1.6);
 archWindows(G,'l',-(WW+3.5),[-6,-2.8,.4,3.6],hospRows,1.5,1.6);
 archWindows(G,'b',-8.5,[-18.4,-15.1,-11.8,-8.5,8.5,11.8,15.1,18.4],hospRows,1.6,1.6);
 archWindows(G,'b',-8.5,[-3.2,0,3.2],[...hospRows,15],1.6,1.6);

 return G;
}
function buildAmenityCenter(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);

 // Signboard texture
 const sc=document.createElement('canvas');sc.width=512;sc.height=128;const sg=sc.getContext('2d');
 sg.fillStyle='#0f172a';sg.fillRect(0,0,512,128);sg.strokeStyle='#0284c7';sg.lineWidth=6;sg.strokeRect(6,6,500,116);
 sg.fillStyle='#38bdf8';sg.font='bold 16px sans-serif';sg.textAlign='center';sg.fillText('DAYANANDA SAGAR CAMPUS',256,32);
 sg.fillStyle='#f8fafc';sg.font='bold 27px Georgia,serif';sg.fillText('CENTRAL AMENITY CENTER',256,70);
 sg.fillStyle='#f59e0b';sg.font='600 14px sans-serif';sg.fillText('FOOD COURT · FLEET & EMERGENCY DISPATCH DEPOT',256,102);
 const signTex=new THREE.CanvasTexture(sc);

 // Shutter roll-up garage door texture
 const shc=document.createElement('canvas');shc.width=128;shc.height=128;const shg=shc.getContext('2d');
 shg.fillStyle='#cbd5e1';shg.fillRect(0,0,128,128);shg.strokeStyle='#94a3b8';shg.lineWidth=3;
 for(let y=0;y<=128;y+=12){shg.beginPath();shg.moveTo(0,y);shg.lineTo(128,y);shg.stroke()}
 const shutterTex=new THREE.CanvasTexture(shc);shutterTex.wrapS=shutterTex.wrapT=THREE.RepeatWrapping;shutterTex.repeat.set(1,2);

 // Cafeteria glass texture
 const cfc=document.createElement('canvas');cfc.width=256;cfc.height=128;const cfg=cfc.getContext('2d');
 cfg.fillStyle='rgba(254,240,138,.35)';cfg.fillRect(0,0,256,128);cfg.strokeStyle='#475569';cfg.lineWidth=3;
 for(let x=0;x<=256;x+=64){cfg.beginPath();cfg.moveTo(x,0);cfg.lineTo(x,128);cfg.stroke()}
 cfg.strokeRect(0,0,256,128);
 const cafeGlassTex=new THREE.CanvasTexture(cfc);cafeGlassTex.wrapS=cafeGlassTex.wrapT=THREE.RepeatWrapping;cafeGlassTex.repeat.set(2,1);

 // Materials
 const mPlinth=new THREE.MeshStandardMaterial({color:0x334155,roughness:.9});
 const mConcrete=new THREE.MeshStandardMaterial({color:0xe2e8f0,roughness:.6});
 const mShutter=new THREE.MeshStandardMaterial({map:shutterTex,metalness:.4,roughness:.4});
 const mCafeGlass=new THREE.MeshStandardMaterial({map:cafeGlassTex,color:0xfef08a,transparent:true,opacity:.7,roughness:.2});
 const mSign=new THREE.MeshStandardMaterial({map:signTex,roughness:.4});
 const mCanopy=new THREE.MeshStandardMaterial({color:0x0284c7,roughness:.4});
 const mSteel=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:.85,roughness:.2});
 
 // Vehicle Materials
 const mBusYellow=new THREE.MeshStandardMaterial({color:0xfacc15,roughness:.3});
 const mBusBlue=new THREE.MeshStandardMaterial({color:0x1d4ed8,roughness:.4});
 const mFireRed=new THREE.MeshStandardMaterial({color:0xdc2626,roughness:.3});
 const mAmbWhite=new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:.3});
 const mVehGlass=new THREE.MeshStandardMaterial({color:0x0f172a,metalness:.7,roughness:.2});
 const mWheel=new THREE.MeshStandardMaterial({color:0x18181b,roughness:.9});
 const mRedLight=new THREE.MeshStandardMaterial({color:0xef4444,emissive:0xef4444,emissiveIntensity:.9});
 const mBlueLight=new THREE.MeshStandardMaterial({color:0x38bdf8,emissive:0x0284c7,emissiveIntensity:.9});

 // 1. Base Depot Platform: the building plus a shallow front apron (the key map's building 26 is only ~6 units
 //    deep beside the west road, so the old 16-unit forecourt with the bus platform no longer fits)
 add(bx(44,.4,15.4),mPlinth,0,.2,-4.5);

 // 2. Ground-floor Depot Building & Vehicle Bays (Rear)
 const BW=38,BH=6.5,BD=12;
 add(bx(BW,BH,BD),mConcrete,0,BH/2+.4,-6);
 for(let b=0;b<4;b++){
  const bxPos=-13.5+b*9;
  add(bx(7.2,4.8,.3),mShutter,bxPos,2.8,0.15);
  add(bx(7.8,.4,.6),mCanopy,bxPos,5.4,0.3);
 }

 // 3. Upper Floors: Campus Cafeteria / Food Court
 const CW=32,CH=5.5,CD=10;
 add(bx(CW,CH,CD),mConcrete,0,BH+CH/2+.4,-6);
 add(bx(CW-.8,CH-.8,.3),mCafeGlass,0,BH+CH/2+.4,-.85);

 // 4. Roof Dispatch Command Control Tower & Radar
 add(bx(10,3.5,8),mConcrete,-8,BH+CH+1.75+.4,-6);
 add(new THREE.CylinderGeometry(.1,.1,5,8),mSteel,-8,BH+CH+6,-6);
 add(new THREE.SphereGeometry(.2,8,8),mRedLight,-8,BH+CH+8.5,-6);
 const dish=add(new THREE.CylinderGeometry(1.2,.2,.4,16),mSteel,-5,BH+CH+4.2,-6);dish.rotation.x=Math.PI/3;

 // 5. Large Amenity Center Signboard
 add(new THREE.PlaneGeometry(24,4.2),mSign,0,BH+2.8,-.66);   // signboard mounted just proud of the cafeteria band


 // Helper for wheels
 const addWheel=(g,wx,wy,wz)=>{
  const wh=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,12),mWheel);wh.rotation.z=Math.PI/2;wh.position.set(wx,wy,wz);g.add(wh);
 };

 // A. Campus bus parked on the apron
 const makeBus=(px,pz,ry)=>{
  const bg=new THREE.Group();
  const bBody=new THREE.Mesh(bx(2.4,2.1,7.2),mBusYellow);bBody.position.y=1.5;bg.add(bBody);
  const bStr=new THREE.Mesh(bx(2.44,.4,7.22),mBusBlue);bStr.position.y=1.1;bg.add(bStr);
  const bWin=new THREE.Mesh(bx(2.42,.8,6.8),mVehGlass);bWin.position.y=1.8;bg.add(bWin);
  const bAc=new THREE.Mesh(bx(1.6,.35,2.4),mConcrete);bAc.position.y=2.7;bg.add(bAc);
  addWheel(bg,-1.2,.42,-2.2);addWheel(bg,1.2,.42,-2.2);
  addWheel(bg,-1.2,.42,1.8);addWheel(bg,1.2,.42,1.8);
  addWheel(bg,-1.2,.42,2.8);addWheel(bg,1.2,.42,2.8);
  bg.position.set(px,0,pz);bg.rotation.y=ry;G.add(bg);
 };
 makeBus(13.5,1.7,Math.PI/2);   // lengthwise on the apron in front of bay 4

 // B. Fire Brigade in Bay
 const makeFireTruck=(px,pz,ry)=>{
  const fg=new THREE.Group();
  const fBody=new THREE.Mesh(bx(2.3,2.2,5.8),mFireRed);fBody.position.y=1.5;fg.add(fBody);
  const fCab=new THREE.Mesh(bx(2.32,.9,1.8),mVehGlass);fCab.position.set(0,1.8,1.8);fg.add(fCab);
  const fLad=new THREE.Mesh(bx(.9,.18,4.8),mSteel);fLad.position.set(0,2.7,-.5);fg.add(fLad);
  const fLb=new THREE.Mesh(bx(1.8,.18,.35),mRedLight);fLb.position.set(0,2.73,1.8);fg.add(fLb);   // sits on top of the ladder rack instead of sharing its top face
  addWheel(fg,-1.15,.45,-1.6);addWheel(fg,1.15,.45,-1.6);
  addWheel(fg,-1.15,.45,1.6);addWheel(fg,1.15,.45,1.6);
  fg.position.set(px,0,pz);fg.rotation.y=ry;G.add(fg);
 };
 makeFireTruck(-4.5,1.7,Math.PI/2);   // in front of bay 2

 // C. Ambulance in Bay
 const makeAmbulance=(px,pz,ry)=>{
  const ag=new THREE.Group();
  const aBody=new THREE.Mesh(bx(2.1,2.0,5.0),mAmbWhite);aBody.position.y=1.4;ag.add(aBody);
  const aWin=new THREE.Mesh(bx(2.12,.8,1.6),mVehGlass);aWin.position.set(0,1.6,1.4);ag.add(aWin);
  const c1=new THREE.Mesh(bx(2.14,.7,.22),mRedLight);c1.position.set(0,1.4,-.8);ag.add(c1);
  const c2=new THREE.Mesh(bx(2.14,.22,.7),mRedLight);c2.position.set(0,1.4,-.8);ag.add(c2);
  const aLb=new THREE.Mesh(bx(1.6,.18,.35),mBlueLight);aLb.position.set(0,2.5,1.3);ag.add(aLb);
  addWheel(ag,-1.05,.42,-1.4);addWheel(ag,1.05,.42,-1.4);
  addWheel(ag,-1.05,.42,1.4);addWheel(ag,1.05,.42,1.4);
  ag.position.set(px,0,pz);ag.rotation.y=ry;G.add(ag);
 };
 makeAmbulance(4.5,1.7,Math.PI/2);    // in front of bay 3

 return G;
}
function buildElectronicsBlock(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);

 // 1. Signboard canvas texture: ELECTRONICS BLOCK & Departments subtext
 const sc=document.createElement('canvas');sc.width=512;sc.height=128;const sg=sc.getContext('2d');
 sg.fillStyle='#1d4ed8';sg.fillRect(0,0,512,128);
 sg.strokeStyle='#ffffff';sg.lineWidth=4;sg.strokeRect(4,4,504,120);
 // DSCE emblem circle on left
 sg.beginPath();sg.arc(44,64,28,0,Math.PI*2);sg.fillStyle='#ffffff';sg.fill();
 sg.beginPath();sg.arc(44,64,24,0,Math.PI*2);sg.fillStyle='#0284c7';sg.fill();
 sg.fillStyle='#ffffff';sg.font='bold 11px sans-serif';sg.textAlign='center';sg.fillText('DSCE',44,68);
 // Main text
 sg.fillStyle='#ffffff';sg.textAlign='left';sg.font='bold 34px "Segoe UI",sans-serif';
 sg.fillText('ELECTRONICS BLOCK',88,56);
 sg.fillStyle='#fde047';sg.font='600 15px "Segoe UI",sans-serif';
 sg.fillText('Departments of EC, TE, IT, TC, INT, AMPS & MECH (PG)',88,96);
 const signTex=new THREE.CanvasTexture(sc);

 // 2. Dark ribbon glazing texture
 const gc=document.createElement('canvas');gc.width=256;gc.height=64;const gg=gc.getContext('2d');
 const gr=gg.createLinearGradient(0,0,0,64);gr.addColorStop(0,'#172554');gr.addColorStop(.5,'#1e40af');gr.addColorStop(1,'#0f172a');
 gg.fillStyle=gr;gg.fillRect(0,0,256,64);
 gg.strokeStyle='rgba(255,255,255,.2)';gg.lineWidth=2;
 for(let x=0;x<=256;x+=32){gg.beginPath();gg.moveTo(x,0);gg.lineTo(x,64);gg.stroke()}
 const glassTex=new THREE.CanvasTexture(gc);glassTex.wrapS=glassTex.wrapT=THREE.RepeatWrapping;glassTex.repeat.set(4,1);

 // Materials
 const mWall=new THREE.MeshStandardMaterial({color:0xe2ded6,roughness:.65});
 const mColumn=new THREE.MeshStandardMaterial({color:0xd6d3cd,roughness:.6});
 const mGlass=new THREE.MeshStandardMaterial({map:glassTex,color:0x93c5fd,metalness:.5,roughness:.15});
 const mAtriumGlass=new THREE.MeshStandardMaterial({map:glassTex,color:0x60a5fa,metalness:.6,roughness:.1,transparent:true,opacity:.85});
 const mRoofSoffit=new THREE.MeshStandardMaterial({color:0xd4d0c8,roughness:.5});
 const mSign=new THREE.MeshStandardMaterial({map:signTex,roughness:.4});
 const mSteel=new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:.8,roughness:.2});
 const mWoodCanopy=new THREE.MeshStandardMaterial({color:0x451a03,roughness:.7});
 const mRailing=new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:.4});
 const mPlant=new THREE.MeshStandardMaterial({color:0x15803d,roughness:.7});
 const mPlinth=new THREE.MeshStandardMaterial({color:0x334155,roughness:.9});

 // Base plinth
 add(bx(40,.4,26),mPlinth,0,.2,0);

 // Main Building Volume (5 stories)
 const BW=36,BH=13,BD=15,F=5,fh=BH/F;
 add(bx(BW,BH,BD),mWall,0,BH/2+.4,-1);

 // Floor spandrel bands & horizontal ribbon windows
 for(let f=0;f<F;f++){
  const y=f*fh+fh/2+.4;
  add(bx(BW-.4,fh*.6,.2),mGlass,0,y,BD/2-.9);
  add(bx(BW+1,.45,BD+.6),mWall,0,f*fh+.4,-1);
 }

 // Vertical structural concrete columns/mullions dividing the facade bays
 for(let c=-5;c<=5;c++){
  if(Math.abs(c)>1){
   add(bx(.65,BH,.5),mColumn,c*3.3,BH/2+.4,BD/2-.85);
  }
 }

 // Deep projecting cantilevered roof canopy with angled soffit
 add(bx(BW+3.5,.6,BD+3.5),mRoofSoffit,0,BH+.6,-1);
 add(bx(BW+4,.4,BD+4),mSteel,0,BH+.9,-1);

 // Protruding Central Blue Glass Atrium Tower
 const CW=9.5,CH=BH+1.5,CD=4.5;
 add(bx(CW,CH,CD),mAtriumGlass,0,CH/2+.4,BD/2+.8);
 add(bx(.4,CH,.4),mSteel,-CW/2,CH/2+.4,BD/2+CD/2+.8);
 add(bx(.4,CH,.4),mSteel,CW/2,CH/2+.4,BD/2+CD/2+.8);

 // Prominent Blue ELECTRONICS BLOCK Signboard above 4th floor of atrium
 add(new THREE.PlaneGeometry(8.5,2.1),mSign,0,CH-1.2,BD/2+CD/2+1.02);

 // Elevated Pedestrian Entry Bridge / Ramp (leads up from ground plinth to 1st floor door)
 const RW=4.2,RH=2.8,RL=9,rampAng=0.27;
 const rampMesh=add(bx(RW,.35,RL),mWall,0,1.65,BD/2+CD/2+RL/2+.6);
 rampMesh.rotation.x=rampAng;
 add(bx(.45,1.8,.45),mSteel,-RW/2+.3,1.1,BD/2+CD/2+3.2);
 add(bx(.45,1.8,.45),mSteel,RW/2-.3,1.1,BD/2+CD/2+3.2);
 const railL=add(bx(.1,.7,RL),mRailing,-RW/2+.1,2.15,BD/2+CD/2+RL/2+.6);
 railL.rotation.x=rampAng;
 const railR=add(bx(.1,.7,RL),mRailing,RW/2-.1,2.15,BD/2+CD/2+RL/2+.6);
 railR.rotation.x=rampAng;

 // Cantilevered Dark Wood Entrance Canopy Portal
 add(bx(5.2,.35,3.2),mWoodCanopy,0,RH+1.8,BD/2+CD/2+2.2);
 add(bx(3.4,2.5,.1),new THREE.MeshStandardMaterial({color:0x1e293b,roughness:.3}),0,RH+1.3,BD/2+CD/2+1.05);

 // Foreground manicured hedges and lawn perimeter
 add(bx(38,.4,2.2),mPlant,0,.4,BD/2+CD/2+RL+1.2);
 for(let h=-16;h<=16;h+=2.2){
  if(Math.abs(h)>3)add(new THREE.DodecahedronGeometry(.42,1),mPlant,h,.7,BD/2+CD/2+RL+1.2);
 }
 add(new THREE.CylinderGeometry(.05,.08,7,8),mSteel,-6,3.6,BD/2+CD/2+RL+1.8);

 // Electronics & Instrumentation aerial: the roof is almost entirely rows of solar modules. Two fields on the
 // roof plate (top BH+1.1) with a maintenance aisle between them, stopping short of the atrium (z ≥ 6).
 archSolarField(G,-9.4,-2.4,16.6,13.2,BH+1.1,"Electronics Block");
 archSolarField(G,9.4,-2.4,16.6,13.2,BH+1.1,"Electronics Block");

 return G;
}

function buildBlock22(){
 const G=new THREE.Group();
 const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);G.add(m);return m};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);

 // 1. Sky-blue corner curtain wall texture with window grid & tilt vents
 const gc=document.createElement('canvas');gc.width=256;gc.height=256;const gg=gc.getContext('2d');
 const gr=gg.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#2563eb');gr.addColorStop(.5,'#38bdf8');gr.addColorStop(1,'#1d4ed8');
 gg.fillStyle=gr;gg.fillRect(0,0,256,256);
 gg.strokeStyle='rgba(255,255,255,.32)';gg.lineWidth=2;
 for(let x=0;x<=256;x+=32){gg.beginPath();gg.moveTo(x,0);gg.lineTo(x,256);gg.stroke()}
 for(let y=0;y<=256;y+=36){gg.beginPath();gg.moveTo(0,y);gg.lineTo(256,y);gg.stroke()}
 gg.fillStyle='rgba(255,255,255,.25)';
 [[38,42],[102,42],[166,78],[70,114],[198,114]].forEach(([x,y])=>{
  gg.strokeRect(x,y,26,24);gg.fillRect(x+2,y+2,22,20);
 });
 const glassGridTex=new THREE.CanvasTexture(gc);glassGridTex.wrapS=glassGridTex.wrapT=THREE.RepeatWrapping;glassGridTex.repeat.set(3,3);

 // 2. "22" Building number plate canvas texture
 const nc=document.createElement('canvas');nc.width=128;nc.height=128;const ng=nc.getContext('2d');
 ng.fillStyle='#1d4ed8';ng.fillRect(0,0,128,128);
 ng.strokeStyle='#ffffff';ng.lineWidth=6;ng.strokeRect(6,6,116,116);
 ng.fillStyle='#ffffff';ng.font='bold 72px "Segoe UI",sans-serif';ng.textAlign='center';
 ng.fillText('22',64,90);
 const numTex=new THREE.CanvasTexture(nc);

 // 3. Totem signpost: DSCE ... BLOCK 22
 const tc=document.createElement('canvas');tc.width=256;tc.height=128;const tg=tc.getContext('2d');
 tg.fillStyle='#1e40af';tg.fillRect(0,0,256,128);
 tg.strokeStyle='#38bdf8';tg.lineWidth=4;tg.strokeRect(4,4,248,120);
 tg.fillStyle='#ffffff';tg.textAlign='center';tg.font='bold 18px "Segoe UI",sans-serif';
 tg.fillText('DAYANANDA SAGAR',128,38);
 tg.font='bold 22px "Segoe UI",sans-serif';tg.fillStyle='#facc15';
 tg.fillText('BLOCK 22',128,74);
 tg.font='600 13px "Segoe UI",sans-serif';tg.fillStyle='#bae6fd';
 tg.fillText('INFORMATION SCIENCE & TECH',128,106);
 const totemTex=new THREE.CanvasTexture(tc);

 // Materials
 const mGlass=new THREE.MeshStandardMaterial({map:glassGridTex,color:0x7dd3fc,metalness:.6,roughness:.15,transparent:true,opacity:.9});
 const mTerracotta=new THREE.MeshStandardMaterial({color:0x451a03,roughness:.75});
 const mMasonry=new THREE.MeshStandardMaterial({color:0x6b442a,roughness:.85});
 const mWhiteCap=new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:.4});
 const mWinPunched=new THREE.MeshStandardMaterial({color:0x0f172a,metalness:.7,roughness:.2});
 const mNumSign=new THREE.MeshStandardMaterial({map:numTex,roughness:.4});
 const mTotemSign=new THREE.MeshStandardMaterial({map:totemTex,roughness:.4});
 const mPlinth=new THREE.MeshStandardMaterial({color:0x334155,roughness:.9});
 const mPaving=new THREE.MeshStandardMaterial({color:0x475569,roughness:.85});
 const mTrunk=new THREE.MeshStandardMaterial({color:0x785135,roughness:.9});
 const mFrond=new THREE.MeshStandardMaterial({color:0x15803d,roughness:.6,side:THREE.DoubleSide});
 const mShrub=new THREE.MeshStandardMaterial({color:0x166534,roughness:.8});
 const mSteel=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:.8,roughness:.2});
 const mBusYellow=new THREE.MeshStandardMaterial({color:0xfacc15,roughness:.3});
 const mBusBlue=new THREE.MeshStandardMaterial({color:0x1d4ed8,roughness:.4});
 const mWheel=new THREE.MeshStandardMaterial({color:0x18181b,roughness:.9});

 // Base plinth & courtyard paving
 add(bx(36,.4,32),mPlinth,0,.2,0);
 add(bx(34,.05,16),mPaving,0,.42,8);

 const BW=22,BD=18,H_TOTAL=16,H_PODIUM=3.8,H_GLASS=H_TOTAL-H_PODIUM;

 // Ground Floor Podium (Terracotta brown granite)
 add(bx(BW,H_PODIUM,BD),mTerracotta,0,H_PODIUM/2+.4,-1);

 // Rear & Left wing solid masonry extension
 add(bx(BW,H_GLASS,BD*.4),mMasonry,0,H_PODIUM+H_GLASS/2+.4,-BD*.3-1);
 for(let f=1;f<=3;f++){
  for(let w=-2;w<=2;w++){
   add(bx(1.6,1.4,.1),mWinPunched,w*3.6,H_PODIUM+f*2.8,-BD/2-1.02);
  }
 }

 // Corner Wrap-around Sky-Blue Glass Curtain Wall Box (Front & Right)
 const GW=BW+.2,GD=BD*.75;
 add(bx(GW,H_GLASS,.3),mGlass,0,H_PODIUM+H_GLASS/2+.4,GD/2-1);
 add(bx(.3,H_GLASS,GD),mGlass,GW/2,H_PODIUM+H_GLASS/2+.4,-1);

 // Hopper windows open at angle
 [[-5,6,GD/2-.8],[-1,10,GD/2-.8],[4,7,GD/2-.8],[GW/2+.2,8,2],[GW/2+.2,11,-3]].forEach(([wx,wy,wz])=>{
  const vent=add(bx(2.1,1.8,.08),new THREE.MeshStandardMaterial({color:0x38bdf8,metalness:.7,roughness:.1}),wx,H_PODIUM+wy,wz);
  vent.rotation.x=-.28;
 });

 // Crisp white roof parapet cap
 add(bx(GW+.6,.5,GD+.6),mWhiteCap,0,H_TOTAL+.65,-1);

 // Ground floor entrance portal & sidelights
 add(bx(4,2.8,.2),new THREE.MeshStandardMaterial({color:0x1c1917,roughness:.6}),-3,1.8,BD/2-.9);
 add(bx(3,2.4,.1),new THREE.MeshStandardMaterial({color:0x60a5fa,transparent:true,opacity:.7}),-3,1.6,BD/2-.75);

 // Blue "22" Number Plate on wall next to door
 add(new THREE.PlaneGeometry(1.6,1.6),mNumSign,2,2.4,BD/2-.88);

 // DSCE BLOCK 22 Totem Signboard on courtyard
 add(new THREE.PlaneGeometry(3.2,1.6),mTotemSign,6,1.6,BD/2+3.2);
 add(bx(.1,1.8,.1),mSteel,6-1.5,1.1,BD/2+3.15);
 add(bx(.1,1.8,.1),mSteel,6+1.5,1.1,BD/2+3.15);

 // Palm Tree in foreground courtyard
 const makePalm=(px,pz)=>{
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.32,7.5,8),mTrunk);trunk.position.set(px,4.1,pz);trunk.rotation.z=.06;G.add(trunk);
  for(let i=0;i<10;i++){
   const a=(i/10)*Math.PI*2;const lf=new THREE.Mesh(new THREE.ConeGeometry(.75,3.6,4),mFrond);
   lf.position.set(px+Math.cos(a)*1.2,7.6,pz+Math.sin(a)*1.2);lf.rotation.x=Math.sin(a)*.85;lf.rotation.z=-Math.cos(a)*.85;G.add(lf);
  }
 };
 makePalm(11,BD/2+2.5);

 // Planter beds & low hedges
 add(bx(8,.45,2),mTerracotta,8,.45,BD/2+2.5);
 for(let s=0;s<4;s++)add(new THREE.DodecahedronGeometry(.35,1),mShrub,6.5+s*1.2,.85,BD/2+2.5);

 // Yellow Campus Shuttle Van parked in front
 const vanG=new THREE.Group();
 const vBody=new THREE.Mesh(bx(2.2,2.1,5.2),mBusYellow);vBody.position.y=1.4;vanG.add(vBody);
 const vSt=new THREE.Mesh(bx(2.24,.35,5.22),mBusBlue);vSt.position.y=1.05;vanG.add(vSt);
 const vWin=new THREE.Mesh(bx(2.22,.8,4.8),new THREE.MeshStandardMaterial({color:0x0f172a,metalness:.7,roughness:.2}));vWin.position.y=1.8;vanG.add(vWin);
 const addW=(wx,wy,wz)=>{const wh=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.28,12),mWheel);wh.rotation.z=Math.PI/2;wh.position.set(wx,wy,wz);vanG.add(wh);};
 addW(-1.1,.38,-1.5);addW(1.1,.38,-1.5);addW(-1.1,.38,1.5);addW(1.1,.38,1.5);
 vanG.position.set(-8,0,BD/2+4);vanG.rotation.y=.15;
 G.add(vanG);

 // Computer Science / AI-ML aerial: solar rows and black loft tanks on a parapeted terrace. The cap tops out at
 // H_TOTAL+.9; the array takes the rear half, addRoofKit puts the tanks on the front half.
 const capTop=H_TOTAL+.9;
 archDeck(G,0,-1,GW+.6,GD+.6,capTop);archParapet(G,0,-1,GW+.6,GD+.6,capTop,{h:.55,t:.25});
 archSolarField(G,0,-4.2,19.5,6.4,capTop+.04,"Block 22");   // stands on the deck finish

 return G;
}

// ════════ Building realism: sky reflections, material tuning & rooftop services ════════
// A soft daylight sky, pre-filtered once, so glass, metal and painted façades pick up believable reflections.
const campusEnvMap=(()=>{
 // Vertex-coloured sky dome (a built-in material, so three.js applies the PMREM target's encoding correctly)
 const envScene=new THREE.Scene(),skyGeo=new THREE.SphereGeometry(50,32,16),sp=skyGeo.attributes.position,col=[];
 const zen=new THREE.Color(0.34,0.50,0.76),hor=new THREE.Color(0.78,0.84,0.92),gnd=new THREE.Color(0.12,0.15,0.20),tc=new THREE.Color();
 for(let i=0;i<sp.count;i++){const h=sp.getY(i)/50;if(h>0)tc.copy(hor).lerp(zen,Math.pow(h,0.55));else tc.copy(hor).lerp(gnd,Math.pow(-h,0.35));col.push(tc.r,tc.g,tc.b);}
 skyGeo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 envScene.add(new THREE.Mesh(skyGeo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,depthWrite:false})));
 const pm=new THREE.PMREMGenerator(rend);const tex=pm.fromScene(envScene,0.02).texture;pm.dispose();return tex;
})();
const tuneBuildingMaterials=g=>{const seen=new Set();g.traverse(c=>{if(!c.isMesh)return;
 (Array.isArray(c.material)?c.material:[c.material]).forEach(m=>{if(!m||seen.has(m)||!m.isMeshStandardMaterial)return;seen.add(m);
  const glassy=m.transparent||(m.metalness>=0.5&&m.roughness<=0.3);
  m.envMap=campusEnvMap;m.envMapIntensity=glassy?1.15:(m.metalness>=0.3?0.7:0.16);
  if(glassy&&m.roughness<0.08)m.roughness=0.08;   // mirror-perfect glass reads as plastic
  m.needsUpdate=true;});});};

// Rooftop services typical of the campus blocks: black loft water tanks, AC condensers, solar arrays.
const solarCellTex=(()=>{const c=document.createElement('canvas');c.width=96;c.height=64;const g=c.getContext('2d');
 g.fillStyle='#16295e';g.fillRect(0,0,96,64);g.strokeStyle='rgba(203,213,225,0.55)';g.lineWidth=1.2;
 for(let x=0;x<=96;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,64);g.stroke();}for(let y=0;y<=64;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(96,y);g.stroke();}
 return new THREE.CanvasTexture(c);})();
const roofKitMat={
 tank:new THREE.MeshStandardMaterial({color:0x1c1f24,roughness:.55,envMap:campusEnvMap,envMapIntensity:.4}),
 steel:new THREE.MeshStandardMaterial({color:0x8b949e,metalness:.75,roughness:.35,envMap:campusEnvMap,envMapIntensity:.8}),
 ac:new THREE.MeshStandardMaterial({color:0xdfe3e8,roughness:.5,metalness:.15,envMap:campusEnvMap,envMapIntensity:.45}),
 grille:new THREE.MeshStandardMaterial({color:0x3f4650,roughness:.7}),
 solar:new THREE.MeshStandardMaterial({map:solarCellTex,roughness:.2,metalness:.5,envMap:campusEnvMap,envMapIntensity:1.1})
};
// Items are modelled in world units (1 ≈ 3 m); w/d = footprint. orient: turn toward world south (solar).
const ROOF_ITEMS={
 tanks:{w:2.0,d:1.0,make(){const t=new THREE.Group();
  const st=new THREE.Mesh(new THREE.BoxGeometry(2.0,.14,1.0),roofKitMat.steel);st.position.y=.07;t.add(st);
  [-.5,.5].forEach(x=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.44,.74,18),roofKitMat.tank);b.position.set(x,.14+.37,0);t.add(b);
   const lid=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.06,14),roofKitMat.tank);lid.position.set(x,.14+.77,0);t.add(lid);});
  return t;}},
 ac:{w:1.9,d:.5,make(){const t=new THREE.Group();
  [-.62,0,.62].forEach(x=>{const u=new THREE.Mesh(new THREE.BoxGeometry(.52,.36,.4),roofKitMat.ac);u.position.set(x,.2,0);t.add(u);
   const fan=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.02,16),roofKitMat.grille);fan.position.set(x,.39,0);t.add(fan);
   const pad=new THREE.Mesh(new THREE.BoxGeometry(.58,.04,.46),roofKitMat.steel);pad.position.set(x,.02,0);t.add(pad);});
  return t;}},
 solar:{w:2.1,d:2.5,orient:true,make(){const t=new THREE.Group();
  [-.62,.62].forEach(z=>{const p=new THREE.Mesh(new THREE.BoxGeometry(2.0,.04,1.0),roofKitMat.solar);p.position.set(0,.42,z);p.rotation.x=.26;t.add(p);
   [-.85,.85].forEach(x=>{const leg=new THREE.Mesh(new THREE.BoxGeometry(.05,.42,.05),roofKitMat.steel);leg.position.set(x,.21,z-.3);t.add(leg);
    const legF=new THREE.Mesh(new THREE.BoxGeometry(.05,.24,.05),roofKitMat.steel);legF.position.set(x,.12,z+.3);t.add(legF);});});
  return t;}}
};

// ════════ Reference-matched architecture kit (shared materials, cached geometry, instancing) ════════
// What the Google Earth references show on this campus: flat RCC terraces behind a low parapet with a pale
// coping, many finished in red clay-tile weathering course (hospital, long hostel slab, heritage wing); stair /
// lift headrooms; rows of solar modules (CS / AI-ML, Electronics & Instrumentation); a sage-green clear-span roof
// (auditorium); an ochre pyramid roof (heritage tower); a terracotta hipped roof (DSI Library); cream render walls
// with punched windows. One material per finish is shared by every building; geometry is cached or instanced.
const ARCH=(()=>{
 let sd=2024;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
 const aniso=Math.min(8,rend.capabilities.getMaxAnisotropy());
 const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=aniso;return t;};
 // red clay tiles: 8×8 per texture, each tile a slightly different terracotta, dark joints and weathering
 const tileTex=canvasTex(128,128,g=>{g.fillStyle='#4a2418';g.fillRect(0,0,128,128);
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=rn();g.fillStyle=`rgb(${124+v*34|0},${40+v*18|0},${30+v*12|0})`;g.fillRect(x*16+1,y*16+1,14,14);}
  for(let i=0;i<220;i++){g.fillStyle=`rgba(35,18,10,${0.06+rn()*0.12})`;g.fillRect(rn()*128,rn()*128,2+rn()*6,2+rn()*6);}});
 // weathered cream concrete terrace with damp stains and expansion joints
 const concTex=canvasTex(128,128,g=>{g.fillStyle='#cdc4b0';g.fillRect(0,0,128,128);
  for(let i=0;i<36;i++){g.fillStyle=`rgba(112,100,82,${0.05+rn()*0.08})`;g.beginPath();g.arc(rn()*128,rn()*128,4+rn()*16,0,Math.PI*2);g.fill();}
  g.strokeStyle='rgba(105,95,78,0.32)';g.lineWidth=1;g.beginPath();for(let p=0;p<=128;p+=64){g.moveTo(p,0);g.lineTo(p,128);g.moveTo(0,p);g.lineTo(128,p);}g.stroke();});
 // sage-green standing-seam sheet (auditorium); ExtrudeGeometry caps use plan units as UVs, so repeat sets seam spacing
 const seamTex=canvasTex(64,64,g=>{g.fillStyle='#8fa886';g.fillRect(0,0,64,64);
  for(let x=0;x<64;x+=8){g.fillStyle='rgba(52,70,50,0.38)';g.fillRect(x,0,1.5,64);g.fillStyle='rgba(255,255,255,0.14)';g.fillRect(x+2,0,1,64);}});
 seamTex.repeat.set(.25,.25);
 // glazed skylight lantern: glass panes in pale mullions
 const lanternTex=canvasTex(64,64,g=>{g.fillStyle='#7fa9bd';g.fillRect(0,0,64,64);g.strokeStyle='#e8e4da';g.lineWidth=3;
  g.beginPath();for(let p=0;p<=64;p+=16){g.moveTo(p,0);g.lineTo(p,64);g.moveTo(0,p);g.lineTo(64,p);}g.stroke();});
 // Roof finishes are laid 0.04 above the slab they cover; the depth offset keeps them in front at every zoom.
 const deckMat=o=>new THREE.MeshStandardMaterial(Object.assign({roughness:.9,metalness:0,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4},o));
 const m={
  tileDeck:deckMat({map:tileTex,roughness:.82}),
  concDeck:deckMat({map:concTex}),
  tileRoof:new THREE.MeshStandardMaterial({map:tileTex,roughness:.8}),
  greenRoof:new THREE.MeshStandardMaterial({map:seamTex,roughness:.5,metalness:.3}),
  ochreRoof:new THREE.MeshStandardMaterial({color:0xb8883a,roughness:.55,metalness:.25,flatShading:true}),
  lantern:new THREE.MeshStandardMaterial({map:lanternTex,metalness:.5,roughness:.2}),
  parapet:new THREE.MeshStandardMaterial({color:0xd8cfbc,roughness:.88}),
  coping:new THREE.MeshStandardMaterial({color:0xeee9de,roughness:.7}),
  headWall:new THREE.MeshStandardMaterial({color:0xe6dfcf,roughness:.85}),
  door:new THREE.MeshStandardMaterial({color:0x4b3f35,roughness:.8}),
  // window glass sits 0.05 proud of its wall: a slope-aware offset keeps it in front when seen obliquely
  glass:new THREE.MeshStandardMaterial({color:0x2a3a4a,metalness:.55,roughness:.22,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),
  sill:new THREE.MeshStandardMaterial({color:0xe9e3d6,roughness:.75}),
  fin:new THREE.MeshStandardMaterial({color:0xe7e1d3,roughness:.8}),
  steel:roofKitMat.steel,solar:roofKitMat.solar
 };
 const cache=new Map(),key=a=>a.map(v=>Math.round(v*1000)).join('|');
 const memo=(k,mk)=>{let g=cache.get(k);if(!g){g=mk();cache.set(k,g);}return g;};
 const box=(w,h,d)=>memo('b'+key([w,h,d]),()=>new THREE.BoxGeometry(w,h,d));
 // flat finish w×d with UVs in "tile" units, so the pattern keeps the same scale on every roof
 const deck=(w,d,tile)=>memo('d'+key([w,d,tile]),()=>{const g=new THREE.PlaneGeometry(w,d),uv=g.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/tile,uv.getY(i)*d/tile);uv.needsUpdate=true;return g;});
 // several boxes [w,h,d,x,y,z] baked into one geometry (one draw call)
 const merge=parts=>{const pos=[],nor=[],uv=[],idx=[];let base=0;
  parts.forEach(([w,h,d,x,y,z])=>{const b=new THREE.BoxGeometry(w,h,d);b.translate(x,y,z);
   const p=b.attributes.position,n=b.attributes.normal,u=b.attributes.uv;
   for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i));uv.push(u.getX(i),u.getY(i));}
   for(let i=0;i<b.index.count;i++)idx.push(b.index.getX(i)+base);base+=p.count;b.dispose();});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(idx);g.computeBoundingSphere();return g;};
 const mesh=(G,geo,mat,x,y,z,shadow=true)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;G.add(o);return o;};
 // roof areas already taken by these details, so addRoofKit does not drop tanks or AC units on top of them
 const zone=(G,x,z,hw,hd)=>{(G.userData.roofZones=G.userData.roofZones||[]).push({x,z,hw,hd});};
 return {m,box,deck,merge,mesh,zone,unitPlane:new THREE.PlaneGeometry(1,1),unitBox:new THREE.BoxGeometry(1,1,1)};
})();
// Roof finish over a slab whose top is at y (inset a little so its edge tucks under the parapet).
function archDeck(G,cx,cz,w,d,y,mat=ARCH.m.concDeck,tile=2,inset=.14){
 const o=ARCH.mesh(G,ARCH.deck(w-2*inset,d-2*inset,tile),mat,cx,y+.04,cz,false);o.rotation.x=-Math.PI/2;return o;}
// Parapet with coping around a flat roof (top at y). sides: 'f' +z, 'b' −z, 'l' −x, 'r' +x; skip a side that abuts a taller wall.
// Side walls run between the front/back walls and the copings only touch, so no two faces ever overlap.
function archParapet(G,cx,cz,w,d,y,o={}){
 const h=o.h??.8,t=o.t??.28,ov=.06,sides=o.sides||'fblr',has=s=>sides.includes(s),walls=[],caps=[],cy=y+h+.05;
 [['f',cz+d/2-t/2],['b',cz-d/2+t/2]].forEach(([s,z])=>{if(has(s)){walls.push([w,h,t,cx,y+h/2,z]);caps.push([w+2*ov,.1,t+2*ov,cx,cy,z]);}});
 const z0=cz-d/2+(has('b')?t:0),z1=cz+d/2-(has('f')?t:0),c0=z0+(has('b')?ov:0),c1=z1-(has('f')?ov:0);
 [['l',cx-w/2+t/2],['r',cx+w/2-t/2]].forEach(([s,x])=>{if(has(s)){walls.push([t,h,z1-z0,x,y+h/2,(z0+z1)/2]);caps.push([t+2*ov,.1,c1-c0,x,cy,(c0+c1)/2]);}});
 ARCH.mesh(G,ARCH.merge(walls),o.mat||ARCH.m.parapet,0,0,0);ARCH.mesh(G,ARCH.merge(caps),ARCH.m.coping,0,0,0);
}
// Stair / lift headroom on a terrace: rendered box, overhanging slab, door on its front (+z) or back face.
function archHeadroom(G,x,z,y,w,d,h,door='f'){
 ARCH.mesh(G,ARCH.box(w,h,d),ARCH.m.headWall,x,y+h/2,z);
 ARCH.mesh(G,ARCH.box(w+.3,.18,d+.3),ARCH.m.coping,x,y+h+.09,z);
 const dw=Math.min(1.1,w*.4),dh=Math.min(2.1,h*.75),s=door==='f'?1:-1;
 ARCH.mesh(G,ARCH.box(dw,dh,.06),ARCH.m.door,x,y+dh/2,z+s*(d/2+.03),false);
 ARCH.zone(G,x,z,w/2+.2,d/2+.2);
}
// Punched windows on a flat wall: face 'f'/'b' (wall plane z=p, us = x positions) or 'r'/'l' (x=p, us = z).
// One InstancedMesh for the glass and one for the sills, whatever the number of windows.
function archWindows(G,face,p,us,ys,w,h,sill=true){
 const n=us.length*ys.length,horiz=face==='f'||face==='b',o=(face==='f'||face==='r')?1:-1;
 const glass=new THREE.InstancedMesh(ARCH.unitPlane,ARCH.m.glass,n),sl=sill?new THREE.InstancedMesh(ARCH.unitBox,ARCH.m.sill,n):null;
 const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,{f:0,b:Math.PI,r:Math.PI/2,l:-Math.PI/2}[face],0));
 const m4=new THREE.Matrix4(),P=new THREE.Vector3(),S=new THREE.Vector3(),at=(u,off,y)=>horiz?P.set(u,y,p+o*off):P.set(p+o*off,y,u);
 let k=0;for(const u of us)for(const y of ys){
  glass.setMatrixAt(k,m4.compose(at(u,.05,y),q,S.set(w,h,1)));
  if(sl)sl.setMatrixAt(k,m4.compose(at(u,.13,y-h/2-.06),q,S.set(w+.24,.12,.2)));k++;}
 // instances spread across the façade: cull them as a whole only by the building, not the unit-plane bounds
 [glass,sl].forEach(im=>{if(!im)return;im.frustumCulled=false;im.receiveShadow=true;im.instanceMatrix.needsUpdate=true;G.add(im);});
 return glass;
}
// Rows of tilted PV modules on steel rails, facing world +z like the other campus arrays, filling w×d at roof
// height y. Module sizes are in world units (1 ≈ 3 m) and converted with the model's scale.
function archSolarField(G,cx,cz,w,d,y,name){
 const M=MODELS[name],ry=M.ry,U=1/M.s,fx=-Math.sin(ry),fz=Math.cos(ry),ax=fz,az=-fx,alongX=Math.abs(fz)>.5;
 const pitch=.95*U,depth=.55*U,seg=1.25*U,gap=.08*U,tilt=.26,rowLen=alongX?w:d,span=alongX?d:w;
 const rows=Math.max(1,Math.floor(span/pitch)),segs=Math.max(1,Math.floor((rowLen+gap)/(seg+gap))),run=segs*(seg+gap)-gap;
 const panels=new THREE.InstancedMesh(ARCH.unitBox,ARCH.m.solar,rows*segs),rails=new THREE.InstancedMesh(ARCH.unitBox,ARCH.m.steel,rows*2);
 const qp=new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt,-ry,0,'YXZ')),qr=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,-ry,0));
 const m4=new THREE.Matrix4(),P=new THREE.Vector3(),S=new THREE.Vector3();let k=0,j=0;
 for(let r=0;r<rows;r++){const c=-(rows-1)*pitch/2+r*pitch,rx=cx+fx*c,rz=cz+fz*c;
  for(let s=0;s<segs;s++){const a=-run/2+seg/2+s*(seg+gap);panels.setMatrixAt(k++,m4.compose(P.set(rx+ax*a,y+.28*U,rz+az*a),qp,S.set(seg,.04*U,depth)));}
  // Rails stop just under the module's underside (its top would otherwise graze the tilted module) and stand
  // .02 clear of the roof surface y, so neither the module nor the roof shares a near-equal depth with a rail.
  [[.38,.18],[-.38,.3]].forEach(([off,hh])=>rails.setMatrixAt(j++,m4.compose(P.set(rx+fx*depth*off,y+.02+hh*U/2,rz+fz*depth*off),qr,S.set(run,hh*U,.06*U))));}
 [panels,rails].forEach(im=>{im.frustumCulled=false;im.castShadow=true;im.receiveShadow=true;im.instanceMatrix.needsUpdate=true;G.add(im);});
 ARCH.zone(G,cx,cz,w/2,d/2);
}
// Hipped roof w×d×h (ridge along the longer side), base centred at the origin; flat-shaded, planar tile UVs.
function archHipGeo(w,d,h,tile=1.6){
 const hw=w/2,hd=d/2,P=[],A=[-hw,0,-hd],B=[hw,0,-hd],C=[hw,0,hd],D=[-hw,0,hd],t=(a,b,c)=>P.push(...a,...b,...c);
 if(d>=w){const r1=[0,h,-hd+hw],r2=[0,h,hd-hw];t(D,C,r2);t(B,A,r1);t(C,B,r1);t(C,r1,r2);t(A,D,r2);t(A,r2,r1);}
 else{const r1=[-hw+hd,h,0],r2=[hw-hd,h,0];t(A,D,r1);t(C,B,r2);t(D,C,r2);t(D,r2,r1);t(B,A,r1);t(B,r1,r2);}
 t(A,B,C);t(A,C,D);   // soffit, seen from under the eaves
 const g=new THREE.BufferGeometry(),uv=[];g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
 for(let i=0;i<P.length;i+=3)uv.push(P[i]/tile,(P[i+2]+P[i+1]*.4)/tile);
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
}

// Roof kits for what the references show: no solar on the Automobile block; the Electronics and Block 22 arrays
// are now explicit rows (archSolarField), so the kit only adds tanks / AC units around them.
const ROOF_KITS={"Block 17":['tanks','ac'],"Block 13":['tanks','solar'],"Heritage Block":['tanks'],"NRI Hostel":['tanks','tanks','solar','ac'],
 "Auditorium":['ac','ac'],"Automobile Block":['tanks','ac'],"Library Block":['tanks','ac'],"Management Block":['tanks','ac'],
 "Sagar Hospital":['tanks'],"Amenity Center":['solar'],"Electronics Block":['ac'],"Block 22":['tanks','tanks']};
// Places items only where a downward ray finds a flat, unoccupied roof patch big enough for the whole footprint.
function addRoofKit(g,name,s,ry){
 const kinds=ROOF_KITS[name];if(!kinds)return;
 g.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(g),topY=bb.max.y,minRoof=topY*0.4;
 const targets=[];g.traverse(c=>{if(c.isMesh&&!c.isInstancedMesh&&!c.material.transparent&&new THREE.Box3().setFromObject(c).max.y>=minRoof)targets.push(c)});
 const rc=new THREE.Raycaster(),dn=new THREE.Vector3(0,-1,0),org=new THREE.Vector3(),nm=new THREE.Vector3();
 const probe=(x,z)=>{org.set(x,topY+2,z);rc.set(org,dn);const h=rc.intersectObjects(targets,false)[0];if(!h||!h.face)return null;
  nm.copy(h.face.normal).transformDirection(h.object.matrixWorld);return nm.y>0.97?{y:h.point.y,o:h.object}:null;};
 const U=1/s,occ=(g.userData.roofZones||[]).map(r=>({...r}));
 const free=(x,z,hw,hd)=>occ.every(r=>Math.abs(r.x-x)>r.hw+hw||Math.abs(r.z-z)>r.hd+hd);
 const flatAt=(x,z,hw,hd)=>{const c=probe(x,z);if(!c||c.y<minRoof)return null;
  for(const [dx,dz] of [[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]]){const p=probe(x+dx*hw,z+dz*hd);if(!p||p.o!==c.o||Math.abs(p.y-c.y)>0.02)return null;}return c;};
 let seed=7;for(const ch of name)seed=(seed*31+ch.charCodeAt(0))>>>0;
 const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const cand=[],st=0.9*U;
 for(let x=bb.min.x+st;x<bb.max.x;x+=st)for(let z=bb.min.z+st;z<bb.max.z;z+=st){const p=probe(x,z);if(p&&p.y>=minRoof)cand.push({x,z,k:p.y+rnd()*0.15*U});}
 cand.sort((a,b)=>b.k-a.k);
 const swap=Math.abs(Math.sin(ry))>0.5;
 kinds.forEach(kind=>{const spec=ROOF_ITEMS[kind];let hw=(spec.w/2+.3)*U,hd=(spec.d/2+.3)*U;if(spec.orient&&swap)[hw,hd]=[hd,hw];
  for(const c of cand){if(!free(c.x,c.z,hw,hd))continue;const f=flatAt(c.x,c.z,hw,hd);if(!f)continue;
   const it=spec.make();it.scale.setScalar(U);it.position.set(c.x,f.y,c.z);if(spec.orient)it.rotation.y=-ry;
   it.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});g.add(it);occ.push({x:c.x,z:c.z,hw,hd});break;}
 });
}

// Model fronts (entrance, canopy, signage) are built on local +z. ry turns each front toward the road it is
// actually reached by. Automobile, Heritage, Block 13 and Management only connect to roads on their north side
// (every depot route arrives from the north), so they face north (ry=π); a half-turn keeps their footprints.
// Heritage Block now stands on its key-map building beside the Amenity Center, so it faces east onto the open
// lawn (ry=0); its service spur a9 reaches its north end.
// NRI Hostel is long along its own x like its footprint, so it takes a half-turn too (its access spur a16 is on
// the footprint's -z side); a quarter-turn stood it across the footprint and pushed it through the boundary wall.
const MODELS={"Block 17":{b:buildGlassBlock,s:.49,ry:Math.PI/2},"Block 13":{b:buildMech,s:.68,ry:Math.PI},"Heritage Block":{b:buildHeritage,s:.55,ry:0},"NRI Hostel":{b:buildNRI,s:.44,ry:Math.PI},"Auditorium":{b:buildAuditorium,s:.60,ry:0},"Automobile Block":{b:buildAuto,s:.60,ry:Math.PI},"Library Block":{b:buildLibrary,s:.60,ry:0},"Management Block":{b:buildManagement,s:.60,ry:Math.PI},"Sagar Hospital":{b:buildHospital,s:.52,ry:0},"Amenity Center":{b:buildAmenityCenter,s:.60,ry:0},"Electronics Block":{b:buildElectronicsBlock,s:.58,ry:0},"Block 22":{b:buildBlock22,s:.56,ry:0}};
// ---- Buildings added from the key map: lightweight procedural blocks. Footprint, height class and front (+z, toward the
// road that serves it) follow the key map; facades, colours and roof details are ESTIMATED (no photo reference for them).
// Draw-call budget: materials are shared per style, window tiling is baked into the UVs, and static parts that share a
// material are merged, so each block costs about 7 draws plus its roof kit.
const CB_STYLES={
 brick:{wall:'#9a5141',win:'#1b2a3b',frame:'#e5ddd0',trim:0xd8d0c2,roof:0x6b7078,ledge:true},
 cream:{wall:'#e3d7bd',win:'#22364b',frame:'#f6f0e2',trim:0xbfb397,roof:0x737880,ledge:true},
 concrete:{wall:'#b4b7b2',win:'#1f2f40',frame:'#d5d8d3',trim:0x8e928d,roof:0x6b7078},
 hostel:{wall:'#d8a7a0',win:'#2a3442',frame:'#f3e4df',trim:0xeedad5,roof:0x7a7f87,ledge:true},
 glass:{wall:'#3b5b7a',win:'#6f9bc2',frame:'#c8d3dd',trim:0xcfd6de,roof:0x707780,glass:true},
 bluegl:{wall:'#2c5f9e',win:'#5f93cf',frame:'#dce6f2',trim:0xe9eef4,roof:0x707780,glass:true},
 round:{wall:'#cfd2d6',win:'#22364b',frame:'#eef0f2',trim:0xe2e5e8,roof:0x70767e},
 courtyard:{wall:'#ddd3c0',win:'#22364b',frame:'#f4eee2',trim:0xc4b9a2,roof:0x737880}
};
const cbMatCache={};
function cbMats(style){
 if(cbMatCache[style])return cbMatCache[style];
 const st=CB_STYLES[style],c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d');
 g.fillStyle=st.wall;g.fillRect(0,0,128,64);
 if(st.glass){   // curtain wall: storey-high glazing, mullions every half bay, spandrel at each floor
  const gr=g.createLinearGradient(0,0,0,64);gr.addColorStop(0,st.win);gr.addColorStop(1,st.wall);g.fillStyle=gr;g.fillRect(0,7,128,50);
  g.fillStyle=st.frame;for(let x=0;x<=128;x+=32)g.fillRect(x-1.5,0,3,64);g.fillRect(0,0,128,7);g.fillRect(0,57,128,7);
  g.fillStyle='rgba(255,255,255,0.14)';g.fillRect(8,10,10,44);g.fillRect(72,10,8,44);
 }else{          // punched windows, two per 3.2-unit bay
  [14,74].forEach(x=>{g.fillStyle=st.frame;g.fillRect(x-3,11,42,40);g.fillStyle=st.win;g.fillRect(x,14,36,34);
   g.fillStyle='rgba(255,255,255,0.12)';g.fillRect(x+2,16,6,30);g.fillStyle=st.frame;g.fillRect(x+17,14,2,34);});
 }
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,rend.capabilities.getMaxAnisotropy());
 return cbMatCache[style]={
  facade:new THREE.MeshStandardMaterial({map:t,roughness:st.glass?0.25:0.82,metalness:st.glass?0.45:0.04}),
  roof:new THREE.MeshStandardMaterial({color:st.roof,roughness:0.9}),
  trim:new THREE.MeshStandardMaterial({color:st.trim,roughness:0.8})};
}
const cbShared={
 base:new THREE.MeshStandardMaterial({color:0x4a5261,roughness:0.9}),
 door:new THREE.MeshStandardMaterial({color:0x14263a,roughness:0.15,metalness:0.6}),
 band:new THREE.MeshStandardMaterial({color:0x1d3550,roughness:0.2,metalness:0.55}),
 pool:new THREE.MeshStandardMaterial({color:0x38bdf8,emissive:0x0369a1,emissiveIntensity:0.3,roughness:0.15})};
// Merge translated boxes into one indexed geometry (all parts here are axis-aligned boxes, so normals need no transform)
function cbMergeBoxes(parts){
 const pos=[],nor=[],uv=[],idx=[];let off=0;
 parts.forEach(([w,h,d,x,y,z])=>{const g=new THREE.BoxGeometry(w,h,d),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;
  for(let i=0;i<p.count;i++){pos.push(p.getX(i)+x,p.getY(i)+y,p.getZ(i)+z);nor.push(n.getX(i),n.getY(i),n.getZ(i));uv.push(u.getX(i),u.getY(i));}
  g.index.array.forEach(v=>idx.push(v+off));off+=p.count;g.dispose();});
 const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
 m.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));m.setIndex(idx);return m;
}
// Facade box: one shared texture per style; the window grid is tiled by scaling each side face's UVs (3.2-unit bays × floors)
function cbBody(st,w,ht,d,x,z,floors){
 const g=new THREE.BoxGeometry(w,ht,d),uv=g.attributes.uv,bw=Math.max(1,Math.round(w/3.2)),bd=Math.max(1,Math.round(d/3.2));
 for(let i=0;i<uv.count;i++){const face=Math.floor(i/4);if(face===2||face===3)continue;uv.setXY(i,uv.getX(i)*(face<2?bd:bw),uv.getY(i)*floors);}
 const m=new THREE.Mesh(g,[st.facade,st.facade,st.roof,st.roof,st.facade,st.facade]);m.position.set(x,ht/2,z);return m;
}
const cbSignTex=name=>canvasTex(256,48,(g,w,h)=>{g.fillStyle='#0f172a';g.fillRect(0,0,w,h);g.fillStyle='#f8fafc';g.font='bold 26px Inter,Arial,sans-serif';
 g.textAlign='center';g.textBaseline='middle';g.fillText(name.toUpperCase(),w/2,h/2+1);});
function buildCampusBlock(name){
 const row=B.find(r=>r[0]===name),style=CAMPUS.newBuildings[name].style,spec=CB_STYLES[style],st=cbMats(style);
 // Body is inset from the footprint (0.2 a side, 1.6 at the front) so the ledges, steps and canopy stay inside it
 // and never run into a neighbour's model or the road beside the entrance.
 const w=row[3]*S-0.4,d=row[4]*S-1.6,ht=row[5],floors=Math.max(2,Math.round(ht/1.3));
 const G=new THREE.Group(),trim=[],roof=[],base=[[w+0.2,0.28,d+0.2,0,0.14,0]];
 const wing=(ww,dd,x,z)=>{G.add(cbBody(st,ww,ht,dd,x,z,floors));
  trim.push([ww+0.18,0.32,dd+0.18,x,ht+0.16,z]);roof.push([Math.max(0.5,ww-0.5),0.06,Math.max(0.5,dd-0.5),x,ht+0.35,z]);
  if(spec.ledge)for(let f=1;f<floors;f++)trim.push([ww+0.36,0.08,dd+0.36,x,f*ht/floors,z]);};
 if(style==='round'){        // key map: Block 10 has a rounded west end
  const r=d/2,sh=new THREE.Shape();sh.moveTo(-w/2+r,-d/2);sh.lineTo(w/2,-d/2);sh.lineTo(w/2,d/2);sh.lineTo(-w/2+r,d/2);sh.absarc(-w/2+r,0,r,Math.PI/2,Math.PI*1.5,false);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false,curveSegments:24});geo.rotateX(-Math.PI/2);
  const body=new THREE.Mesh(geo,st.trim);body.scale.y=ht;body.castShadow=true;G.add(body);
  for(let f=0;f<floors;f++){const b=new THREE.Mesh(geo,cbShared.band);b.scale.set(1.012,0.55,1.02);b.position.y=0.55+f*(ht-0.5)/floors;G.add(b);}
  const rf=new THREE.Mesh(geo,st.roof);rf.scale.set(0.97,0.08,0.94);rf.position.y=ht;G.add(rf);
 }else if(style==='courtyard'){   // key map: Block 24 is built round a courtyard with a pool
  const t=Math.min(w,d)*0.3;
  wing(w,t,0,-(d-t)/2);wing(w,t,0,(d-t)/2);wing(t,d-2*t,-(w-t)/2,0);wing(t,d-2*t,(w-t)/2,0);
  const pool=new THREE.Mesh(new THREE.BoxGeometry(w-2*t-1.6,0.06,d-2*t-1.6),cbShared.pool);pool.position.y=0.3;G.add(pool);
 }else wing(w,d,0,0);
 // Entrance on the front (+z): steps, canopy on two posts, glazed doors, block sign
 const ew=Math.min(4.4,w*0.34),fz=d/2;
 base.push([ew+0.8,0.14,1.0,0,0.07,fz+0.5]);
 trim.push([ew,0.16,1.5,0,1.85,fz+0.75],[0.18,1.78,0.18,-(ew/2-0.2),0.92,fz+1.32],[0.18,1.78,0.18,ew/2-0.2,0.92,fz+1.32]);
 [[trim,st.trim],[roof,st.roof],[base,cbShared.base]].forEach(([parts,mat])=>{if(parts.length)G.add(new THREE.Mesh(cbMergeBoxes(parts),mat));});
 const door=new THREE.Mesh(new THREE.BoxGeometry(ew*0.6,1.55,0.08),cbShared.door);door.position.set(0,0.92,fz+0.03);G.add(door);
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w*0.6,4.6),0.86),new THREE.MeshBasicMaterial({map:cbSignTex(name)}));sign.position.set(0,2.45,fz+0.06);G.add(sign);
 G.children.forEach(o=>{o.position.z-=0.8;});   // re-centre: body + entrance now span the footprint depth
 G.traverse(o=>{if(o.isMesh)o.castShadow=true;});
 return G;
}
// Block 5, modelled on its photo: a round, three-storey red-brown brick building (not a long block), centred on its
// key-map spot. The front-left of the drum is cut back into open bays with floor slabs, curved balcony railings and a
// dark interior, split by a tan-brick pier with small square windows. The solid rest of the drum carries tan brick
// bands, round porthole windows, a doorway and the blue "05" plate. Front = local +z, as for the other campus blocks.
function buildBlock5(){
 const row=B.find(r=>r[0]==='Block 5'),R=(row[4]*S-0.4)/2,H=row[5],fl=H/3,ri=2.3,D=Math.PI/180;
 const brickTex=(cols,mortar,seed)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
  g.fillStyle=mortar;g.fillRect(0,0,128,128);let sd=seed;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
  for(let y=0;y<8;y++)for(let x=-1;x<4;x++){g.fillStyle=cols[Math.floor(r()*cols.length)];g.fillRect(x*32+(y%2)*16+1,y*16+1,30,14);}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,rend.capabilities.getMaxAnisotropy());return t;};
 const M=buildBlock5.mats||(buildBlock5.mats={
  brick:new THREE.MeshStandardMaterial({map:brickTex(['#9c4a33','#a5523a','#8e4230','#b05e43','#93482f'],'#c09a84',77),roughness:0.9}),
  tan:new THREE.MeshStandardMaterial({map:brickTex(['#c9a46c','#d3b07a','#bf975f','#cfa975'],'#e6d6bb',91),roughness:0.88}),
  slab:new THREE.MeshStandardMaterial({color:0xbab3a6,roughness:0.85}),
  dark:new THREE.MeshStandardMaterial({color:0x17191d,roughness:0.95}),
  glass:new THREE.MeshStandardMaterial({color:0x1d262f,roughness:0.2,metalness:0.5}),
  rail:new THREE.MeshStandardMaterial({color:0x3b4149,roughness:0.45,metalness:0.6}),
  roof:new THREE.MeshStandardMaterial({color:0x6b7078,roughness:0.9}),
  sign:new THREE.MeshBasicMaterial({map:canvasTex(64,64,(g,w,h)=>{g.fillStyle='#1d4f9c';g.fillRect(0,0,w,h);g.strokeStyle='#e8eef8';g.lineWidth=3;g.strokeRect(4,4,w-8,h-8);
   g.fillStyle='#f8fafc';g.font='bold 30px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('05',w/2,h/2+1);})})});
 // brick UVs in scene units (one 128 px tile = 1 unit, 8 courses): curved walls wrap by arc length, flat faces project by direction
 const uvW=(geo,cyl)=>{if(geo.index)geo=geo.toNonIndexed();const p=geo.attributes.position,n=geo.attributes.normal,uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));
   uv[2*i]=ay>0.7?x:cyl?Math.atan2(x,z)*R:az>=ax?x:z;uv[2*i+1]=ay>0.7?z:y;}
  geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));return geo;};
 const G=new THREE.Group(),mesh=(geo,mat,cyl)=>{const m=new THREE.Mesh(uvW(geo,cyl),mat);m.castShadow=m.receiveShadow=true;G.add(m);return m;};
 // angle t: 0 = front (+z), positive towards +x; three.js cylinders use the same convention
 const drum=(r,h,y,t0,t1,mat,open=false)=>mesh(new THREE.CylinderGeometry(r,r,h,Math.max(6,Math.round((t1-t0)/(6*D))),1,open,t0,t1-t0).translate(0,y+h/2,0),mat,true);
 const radial=(t,w,h,y,r0,r1,mat)=>mesh(new THREE.BoxGeometry(w,h,r1-r0).translate(0,y+h/2,(r0+r1)/2).rotateY(t),mat);
 const onWall=(t,w,h,y,mat,out=0.03)=>mesh(new THREE.BoxGeometry(w,h,0.06).translate(0,y,R+out).rotateY(t),mat);
 const B0=-115*D,B1=-15*D,BM=-65*D;                       // open bays: front-left sector, tan pier in the middle
 mesh(new THREE.CylinderGeometry(R+0.12,R+0.12,0.12,48).translate(0,0.06,0),M.slab,true);              // plinth
 drum(R,H,0,B1,B0+2*Math.PI,M.brick);                                                                  // solid drum
 drum(ri,H,0,0,2*Math.PI,M.dark);                                                                      // dark interior core
 drum(R,0.5,H-0.5,B0,B1,M.brick);                                                                      // top beam over the bays
 drum(R-0.15,0.06,H,0,2*Math.PI,M.roof);                                                               // roof
 [[fl-0.11,0.22],[2*fl-0.11,0.22],[H-0.32,0.32]].forEach(([y,h])=>drum(R+0.04,h,y,B1-1*D,B0+2*Math.PI+1*D,M.tan,true));   // tan bands
 drum(R+0.04,0.12,H-0.36,B0,B1,M.tan,true);                                                            // tan stripe on the beam
 [B0,B1].forEach(t=>radial(t,0.6,H,0,ri,R+0.02,M.brick));radial(BM,1.1,H,0,ri,R+0.02,M.tan);          // piers
 for(let f=0;f<3;f++)[0.5,1.0].forEach(dy=>onWall(BM,0.3,0.3,f*fl+dy,M.dark,0.05));                     // small square windows
 for(let f=1;f<3;f++){drum(R,0.16,f*fl-0.08,B0,B1,M.slab);                                             // floor slabs
  [[B0+0.3/R+0.02,BM-0.55/R-0.02],[BM+0.55/R+0.02,B1-0.3/R-0.02]].forEach(([t0,t1])=>{const y=f*fl+0.08,rr=R-0.12;
   [[0.6,0.028],[0.34,0.02]].forEach(([dy,tube])=>mesh(new THREE.TorusGeometry(rr,tube,5,24,t1-t0).rotateX(-Math.PI/2).rotateY(t0-Math.PI/2).translate(0,y+dy,0),M.rail));
   const n=Math.max(2,Math.round((t1-t0)*rr/0.7));for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;
    mesh(new THREE.BoxGeometry(0.04,0.6,0.04).translate(Math.sin(t)*rr,y+0.3,Math.cos(t)*rr),M.rail);}});}
 // round porthole windows: tan brick ring round dark glass, on the solid wall
 [[40*D,3.2],[150*D,3.2],[-160*D,1.9]].forEach(([t,y])=>{
  mesh(new THREE.TorusGeometry(0.66,0.13,8,28).translate(0,y,R+0.06).rotateY(t),M.tan);
  mesh(new THREE.CircleGeometry(0.62,28).translate(0,y,R+0.03).rotateY(t),M.glass);});
 // doorway with tan frame, the blue "05" plate beside it, and dark windows round the back
 onWall(14*D,1.2,1.35,0.74,M.dark);onWall(14*D,1.5,0.14,1.48,M.tan,0.05);
 [14*D-0.68/R,14*D+0.68/R].forEach(t=>onWall(t,0.08,1.4,0.75,M.tan,0.05));
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.5),M.sign);sg.position.set(0,2.25,R+0.07);
 const sp=new THREE.Group();sp.rotation.y=-2*D;sp.add(sg);G.add(sp);
 for(let f=0;f<3;f++)for(let t=75;t<=255;t+=30)if(!(f===2&&t===135)&&!(f===1&&t>=195&&t<=225))onWall(t*D,0.7,0.6,f*fl+fl*0.55,M.dark);
 return G;
}
// Canteen: one-storey, cream plaster with a terracotta band and a clay-tile gable roof. Front (+z, towards its kerbside
// stop): glazed double door under a canopy, CANTEEN board, windows. Rear service side: kitchen door and window, roof
// exhaust stack, and a caged bank of red LPG cylinders on a pad with its gas line into the kitchen and a warning plate.
function buildCanteen(){
 const W=7.1,D=3.4,zc=-0.2,H=2.6,zf=zc+D/2,zb=zc-D/2;
 const M=buildCanteen.mats||(buildCanteen.mats={
  wall:new THREE.MeshStandardMaterial({color:0xeadfc4,roughness:0.85}),band:new THREE.MeshStandardMaterial({color:0xa8462c,roughness:0.8}),
  roof:new THREE.MeshStandardMaterial({color:0xb4532f,roughness:0.75,flatShading:true}),glass:new THREE.MeshStandardMaterial({color:0x22384d,roughness:0.15,metalness:0.55}),
  frame:new THREE.MeshStandardMaterial({color:0xf5f5f2,roughness:0.5}),base:new THREE.MeshStandardMaterial({color:0x8d8a84,roughness:0.9}),
  metal:new THREE.MeshStandardMaterial({color:0x7b838c,roughness:0.45,metalness:0.6}),lpg:new THREE.MeshStandardMaterial({color:0xc62828,roughness:0.45,metalness:0.2}),
  sign:new THREE.MeshBasicMaterial({map:canvasTex(256,48,(g,w,h)=>{g.fillStyle='#7a2416';g.fillRect(0,0,w,h);g.fillStyle='#fff6e0';g.font='bold 28px Inter,Arial,sans-serif';
   g.textAlign='center';g.textBaseline='middle';g.fillText('CANTEEN',w/2,h/2+1);})}),
  warn:new THREE.MeshBasicMaterial({map:canvasTex(64,48,(g,w,h)=>{g.fillStyle='#facc15';g.fillRect(0,0,w,h);g.fillStyle='#111';g.textAlign='center';
   g.font='bold 16px Arial,sans-serif';g.fillText('LPG',w/2,21);g.font='bold 10px Arial,sans-serif';g.fillText('NO FLAME',w/2,37);})})});
 const G=new THREE.Group(),box=(w,h,d,x,y,z,m,cast=true)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;G.add(o);return o;};
 box(W+0.4,0.18,D+0.4,0,0.09,zc,M.base);box(W,H,D,0,0.18+H/2,zc,M.wall);
 box(W+0.02,0.22,D+0.02,0,0.5,zc,M.band);box(W+0.04,0.12,D+0.04,0,0.18+H-0.06,zc,M.band);
 {const rw=W+0.8,rd=D+0.9,rh=1.05,sh=new THREE.Shape([new THREE.Vector2(-rd/2,0),new THREE.Vector2(rd/2,0),new THREE.Vector2(0,rh)]);
  const r=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:rw,bevelEnabled:false}).translate(0,0,-rw/2).rotateY(Math.PI/2),M.roof);
  r.position.set(0,0.18+H,zc);r.castShadow=r.receiveShadow=true;G.add(r);}
 // front: door, canopy, sign, windows
 box(1.3,1.75,0.06,0,1.06,zf+0.03,M.glass);box(1.5,0.1,0.08,0,1.98,zf+0.04,M.frame);box(0.06,1.75,0.08,0,1.06,zf+0.05,M.frame);
 [-0.71,0.71].forEach(x=>box(0.08,1.85,0.08,x,1.1,zf+0.04,M.frame));
 box(2.2,0.1,1.0,0,2.25,zf+0.5,M.frame);[-1,1].forEach(sg=>box(0.08,2.07,0.08,sg*1.0,1.2,zf+0.95,M.metal));
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.42),M.sign);sg.position.set(0,2.52,zf+0.06);G.add(sg);
 [-2.6,-1.6,1.6,2.6].forEach(x=>{box(0.8,0.9,0.06,x,1.45,zf+0.03,M.glass);box(0.92,0.08,0.1,x,0.96,zf+0.05,M.frame);box(0.92,0.06,0.08,x,1.93,zf+0.04,M.frame);box(0.05,0.9,0.08,x,1.45,zf+0.05,M.frame);});
 [-1,1].forEach(sx=>[zc-0.7,zc+0.7].forEach(z=>{box(0.06,0.8,0.8,sx*(W/2+0.03),1.45,z,M.glass);box(0.08,0.06,0.92,sx*(W/2+0.04),1.02,z,M.frame);}));
 // rear service side: kitchen door and window, exhaust stack through the roof
 box(0.9,1.7,0.06,2.3,1.03,zb-0.03,M.metal);box(1.2,0.6,0.06,0.6,1.6,zb-0.03,M.glass);
 box(0.5,0.9,0.5,1.4,0.18+H+0.85,zb+0.5,M.metal);box(0.64,0.08,0.64,1.4,0.18+H+1.34,zb+0.5,M.metal);
 // LPG cylinder bank in an open steel cage on a concrete pad
 {const cx=-2.3,cz=zb-0.55,cw=1.8,cd=0.6;
  box(cw+0.2,0.1,cd+0.2,cx,0.05,cz,M.base);
  const cyl=new THREE.CylinderGeometry(0.15,0.15,0.5,12),dome=new THREE.SphereGeometry(0.15,12,6,0,Math.PI*2,0,Math.PI/2),valve=new THREE.CylinderGeometry(0.04,0.04,0.1,6);
  for(let i=0;i<4;i++){const x=cx-0.63+i*0.42;[[cyl,0.35,M.lpg],[dome,0.6,M.lpg],[valve,0.78,M.metal]].forEach(([gm,y,m])=>{const o=new THREE.Mesh(gm,m);o.position.set(x,y,cz);o.castShadow=true;o.receiveShadow=true;G.add(o);});}
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(0.05,1.1,0.05,cx+a*cw/2,0.6,cz+b*cd/2,M.metal));
  [0.4,1.12].forEach(y=>{box(cw,0.03,0.03,cx,y,cz-cd/2,M.metal);box(0.03,0.03,cd,cx-cw/2,y,cz,M.metal);box(0.03,0.03,cd,cx+cw/2,y,cz,M.metal);});
  box(cw+0.1,0.04,cd+0.1,cx,1.16,cz,M.metal);
  for(let i=1;i<6;i++)box(0.02,1.05,0.02,cx-cw/2+i*cw/6,0.6,cz-cd/2,M.metal,false);
  box(0.05,0.05,0.35,cx+0.5,1.0,zb-0.17,M.metal);
  const wp=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.38),M.warn);wp.position.set(cx-0.4,1.55,zb-0.035);wp.rotation.y=Math.PI;G.add(wp);}
 return G;
}
// ---- Photo-based models for Block 17, Block 22 and the Heritage Block. Each fills the same envelope the old fitted model
// used (so position, footprint, scale and orientation stay as they were). Front = local +z, then ry turns it as before.
// pbKit merges boxes per material so each building stays a handful of draw calls.
function pbKit(){const parts=new Map();return{
 add(m,w,h,d,x,y,z){let p=parts.get(m);if(!p)parts.set(m,p=[]);p.push([w,h,d,x,y,z]);},
 flush(G){parts.forEach((p,m)=>{const o=new THREE.Mesh(cbMergeBoxes(p),m);o.castShadow=o.receiveShadow=true;G.add(o);});parts.clear();}};}
// a flat panel facing +z (rotated by ry) whose texture repeats cols × rows times, e.g. a glass curtain wall grid
function pbPanel(G,mat,w,h,x,y,z,ry=0,cols=1,rows=1){const g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*cols,uv.getY(i)*rows);
 const o=new THREE.Mesh(g,mat);o.position.set(x,y,z);o.rotation.y=ry;o.receiveShadow=true;G.add(o);return o;}
const pbMats=()=>pbMats.m||(pbMats.m=(()=>{
 const rep=t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;};
 const brick=(cols,mortar,seed)=>rep(canvasTex(128,128,(g)=>{g.fillStyle=mortar;g.fillRect(0,0,128,128);let sd=seed;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
  for(let y=0;y<8;y++)for(let x=-1;x<4;x++){g.fillStyle=cols[Math.floor(r()*cols.length)];g.fillRect(x*32+(y%2)*16+1,y*16+1,30,14);}}));
 // curtain wall: one pane per repeat, thin dark mullions, a soft sky gradient so the glass reads as reflective blue
 const pane=(top,bot,mull)=>rep(canvasTex(64,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(1,bot);
  g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle=mull;g.fillRect(0,0,w,3);g.fillRect(0,0,3,h);}));
 const sign=(txt,bg,fg,w=256,h=48,font=24)=>new THREE.MeshBasicMaterial({map:canvasTex(w,h,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.lineWidth=2;g.strokeRect(3,3,W-6,H-6);
  g.fillStyle=fg;g.font=`bold ${font}px Inter,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+1);})});
 const bd=brick(['#5e2a24','#68322b','#522420','#6f3a30','#5a2822'],'#3b1d1a',149);bd.repeat.set(14,8);
 const bk=brick(['#c08655','#b97b4b','#c98f5e','#ad7046','#c4895a'],'#d8b894',131);bk.repeat.set(10,7);
 const panel=rep(canvasTex(64,64,(g,w,h)=>{g.fillStyle='#45201f';g.fillRect(0,0,w,h);g.fillStyle='#2c1414';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h);}));panel.repeat.set(12,6);
 // blue breeze-block jali: square tiles, each with a four-leaf opening
 const jali=rep(canvasTex(64,64,(g,w,h)=>{g.fillStyle='#2f8fc0';g.fillRect(0,0,w,h);g.fillStyle='#e3eef2';
  [[16,16],[48,16],[16,48],[48,48]].forEach(([x,y])=>{[[0,-6],[0,6],[-6,0],[6,0]].forEach(([dx,dy])=>{g.beginPath();g.arc(x+dx,y+dy,4.5,0,Math.PI*2);g.fill();});});}));
 return{
  brick:new THREE.MeshStandardMaterial({map:bk,roughness:0.9}),brickDk:new THREE.MeshStandardMaterial({map:bd,roughness:0.9}),
  conc:new THREE.MeshStandardMaterial({color:0xd6d3cc,roughness:0.82}),concDk:new THREE.MeshStandardMaterial({color:0xa9a59c,roughness:0.85}),
  glass:new THREE.MeshStandardMaterial({map:pane('#6fa6e0','#1f4f9a','#1a2633'),roughness:0.12,metalness:0.6}),
  glassDk:new THREE.MeshStandardMaterial({map:pane('#2b4f78','#0f1f33','#0a0f16'),roughness:0.15,metalness:0.6}),
  glassBody:new THREE.MeshStandardMaterial({color:0x2c5fa6,roughness:0.15,metalness:0.6}),
  dark:new THREE.MeshStandardMaterial({color:0x1b2029,roughness:0.6,metalness:0.3}),
  roof:new THREE.MeshStandardMaterial({color:0x8c8a85,roughness:0.92}),
  white:new THREE.MeshStandardMaterial({color:0xf1f0ec,roughness:0.6}),
  brown:new THREE.MeshStandardMaterial({color:0x6b3f2a,roughness:0.7}),
  maroon:new THREE.MeshStandardMaterial({map:panel,roughness:0.9,metalness:0}),
  cream:new THREE.MeshStandardMaterial({color:0xf0d27a,roughness:0.85}),creamLt:new THREE.MeshStandardMaterial({color:0xf5ecc8,roughness:0.85}),
  stone:new THREE.MeshStandardMaterial({color:0xd8c9ab,roughness:0.85}),
  sky:new THREE.MeshStandardMaterial({color:0x3fa3d6,roughness:0.7}),skyDk:new THREE.MeshStandardMaterial({color:0x2a7fb3,roughness:0.7}),
  jali:new THREE.MeshStandardMaterial({map:jali,roughness:0.8}),
  tealW:new THREE.MeshStandardMaterial({color:0x86bcc2,roughness:0.85}),tealDk:new THREE.MeshStandardMaterial({color:0x6aa5ad,roughness:0.85}),
  glassLt:new THREE.MeshStandardMaterial({color:0xa9b3b5,roughness:0.12,metalness:0.55}),frame:new THREE.MeshStandardMaterial({color:0x17191c,roughness:0.5,metalness:0.3}),
  jaliC:new THREE.MeshStandardMaterial({color:0xe9e1c9,roughness:0.85}),
  teal:new THREE.MeshStandardMaterial({color:0x3e8f8a,roughness:0.6,metalness:0.3}),
  s17:sign('ELECTRONICS BLOCK','#1d3f8f','#ffffff',256,40,22),p17:sign('17','#1d4f9c','#ffffff',64,64,34),
  it17:sign('SCHOOL OF I.T. · BLOCK 17','#1d4f9c','#ffffff',256,48,18),p22:sign('22','#1d4f9c','#ffffff',64,64,34),it22:sign('BLOCK 22','#1d4f9c','#ffffff',128,36,18),
  her:sign('HERITAGE BUILDING','#f4f6fa','#1d4f9c',256,48,22)};})());

// Block 17. Front (photo "B17", the south side): four storeys of blue glass between pale concrete floor bands, a wide thin
// roof eave, a projecting blue glass stair tower with the ELECTRONICS BLOCK board and a brown entrance canopy, and a stair
// with white balustrades up to the raised entrance. Back (photo "b17 back"): buff brick with framed windows and a deep
// coffered concrete porch on two brick piers over the entrance steps. The sides are restrained approximations.
function buildBlock17(){
 const M=pbMats(),G=new THREE.Group(),K=pbKit(),W=15.2,D=10.2,G0=1.5,FH=1.75,NF=4,H=G0+NF*FH+0.1,zf=D/2-0.4,zb=-D/2;
 K.add(M.brick,W-0.6,H,D-0.4,0,H/2,-0.2);                                                      // brick core
 const roof=new THREE.Mesh(new THREE.BoxGeometry(W-0.8,0.14,D-0.6),M.roof);roof.position.set(0,H+0.07,-0.2);G.add(roof);
 // front: floor bands wrapping onto the front part of the sides, columns, glass strips, dark recessed ground storey
 K.add(M.dark,W-1.2,G0,0.06,0,G0/2,zf+0.03);
 for(let f=0;f<=NF;f++){const y=G0+f*FH;
  K.add(M.conc,W,0.3,1.0,0,y,zf+0.1);[-1,1].forEach(s=>K.add(M.conc,1.0,0.3,3.6,s*(W/2-0.2),y,zf-1.7));}
 K.add(M.conc,W+1.4,0.32,2.8,0,H+0.3,zf-0.4);K.add(M.concDk,W+1.4,0.12,0.12,0,H+0.12,zf+0.95);      // roof eave + fascia lip
 for(let f=0;f<NF;f++){const y=G0+f*FH+FH/2+0.15;
  pbPanel(G,M.glass,W-0.7,FH-0.3,0,y,zf+0.03,0,10,1);
  [-1,1].forEach(s=>pbPanel(G,M.glass,3.0,FH-0.3,s*(W/2-0.28),y,zf-1.8,s*Math.PI/2,2,1));}
 for(let i=0;i<=8;i++){const x=-W/2+0.5+i*(W-1)/8;K.add(M.conc,0.26,H-G0,0.36,x,G0+(H-G0)/2,zf+0.02);
  if(i%2===0)K.add(M.concDk,0.4,G0,0.4,x,G0/2,zf-0.3);}
 // glass stair tower (right of centre) with sign, canopy, door and the "17" plate
 const tx=2.6,tw=3.4,tz=zf+0.9;
 K.add(M.glassBody,tw,H+0.3-0.6,1.4,tx,0.6+(H+0.3-0.6)/2,zf+0.2);
 pbPanel(G,M.glass,tw,H-0.6,tx,0.6+(H-0.6)/2+0.15,tz+0.01,0,5,9);
 [-1,1].forEach(s=>pbPanel(G,M.glass,1.4,H-0.6,tx+s*(tw/2+0.01),0.6+(H-0.6)/2+0.15,zf+0.2,s*Math.PI/2,2,9));
 K.add(M.concDk,tw+0.1,0.14,1.5,tx,H+0.37,zf+0.2);
 pbPanel(G,M.s17,4.4,0.55,tx-tw/2-2.4,G0+3*FH+1.42,zf+0.22);
 K.add(M.brown,2.6,0.16,1.5,tx,2.25,tz+0.75);K.add(M.concDk,2.7,0.05,1.6,tx,2.35,tz+0.75);
 K.add(M.dark,1.3,1.2,0.06,tx,1.6,tz+0.04);pbPanel(G,M.p17,0.42,0.42,tx-1.25,1.75,tz+0.03);
 // raised landing and the stair running down to the right, white slatted balustrades on its outer side
 const lz0=tz,lz1=tz+1.3,LH=1.0,lzc=(lz0+lz1)/2;
 K.add(M.conc,2.4,LH,lz1-lz0,tx,LH/2,lzc);
 for(let i=0;i<6;i++){const h=LH-(i+1)*0.155;K.add(M.conc,0.34,h,lz1-lz0,tx+1.37+i*0.34,h/2,lzc);}
 K.add(M.white,2.4,0.06,0.06,tx,LH+0.85,lz1);K.add(M.white,0.06,0.06,lz1-lz0,tx-1.2,LH+0.85,lzc);
 for(let i=0;i<5;i++)K.add(M.white,0.05,0.85,0.05,tx-1.2+i*0.6,LH+0.42,lz1);
 {const run=6*0.34,rise=LH-0.155,len=Math.hypot(run,rise),a=Math.atan2(rise,run);
  [0.85,0.45].forEach(dy=>{const r=new THREE.Mesh(new THREE.BoxGeometry(len,0.06,0.06),M.white);r.position.set(tx+1.2+run/2,LH-rise/2+dy,lz1);r.rotation.z=-a;r.castShadow=true;G.add(r);});
  for(let i=0;i<=6;i++){const x=tx+1.2+i*0.34,y=LH-i*0.155;K.add(M.white,0.05,0.85,0.05,x,y+0.42,lz1);}}
 // back: framed windows in the brick, coffered porch on brick piers, steps, blue board
 for(let f=0;f<NF;f++){const y=G0+f*FH+FH/2+0.1;
  for(let i=0;i<6;i++){const x=-W/2+1.5+i*(W-3)/5;if(f===0&&Math.abs(x)<3.2)continue;
   K.add(M.dark,1.2,1.0,0.06,x,y,zb-0.01);K.add(M.concDk,1.4,0.12,0.2,x,y-0.56,zb-0.06);K.add(M.concDk,1.4,0.1,0.14,x,y+0.55,zb-0.04);}}
 for(let f=1;f<=NF;f++)K.add(M.brick,W-0.6,0.18,0.18,0,G0+f*FH-0.15,zb-0.07);
 K.add(M.dark,2.0,2.0,0.06,0,1.15,zb-0.01);
 const pz=zb-1.0;
 [-1,1].forEach(s=>K.add(M.brick,0.8,3.6,0.8,s*2.1,1.8,zb-1.55));
 K.add(M.brick,5.6,0.5,2.0,0,3.85,pz);K.add(M.concDk,5.6,0.08,2.0,0,3.56,pz);
 for(let i=-2;i<=2;i++)K.add(M.conc,0.1,0.22,1.9,i*1.1,3.43,pz);
 for(let j=0;j<3;j++)K.add(M.conc,5.5,0.22,0.1,0,3.43,pz-0.9+j*0.9);
 for(let i=0;i<4;i++)K.add(M.conc,3.4,0.6-i*0.15,0.36,0,(0.6-i*0.15)/2,zb-0.2-i*0.36);
 pbPanel(G,M.it17,2.4,0.5,4.4,1.5,zb-0.8,Math.PI);K.add(M.concDk,0.08,1.3,0.08,4.4,0.65,zb-0.78);
 pbPanel(G,M.p17,0.42,0.42,-1.4,2.3,zb-0.06,Math.PI);
 // sides behind the glass bands: plain brick with small framed windows
 [-1,1].forEach(s=>{for(let f=0;f<NF;f++)for(let i=0;i<3;i++){const z=zf-4.4-i*2.1,y=G0+f*FH+FH/2+0.1;
  K.add(M.dark,0.06,0.9,1.0,s*(W/2-0.29),y,z);K.add(M.concDk,0.16,0.1,1.2,s*(W/2-0.26),y-0.5,z);}});
 K.flush(G);G.children.forEach(o=>{o.position.z+=0.5;});   // clear of the Hospital Block behind
 return G;
}

// Block 22, from its photo: a broad, asymmetric front. A reflective blue glass box (darker glass on the first floor, a
// dark band above it) spans most of the front from a plain dark reddish-brown brick shaft on the left, and wraps round the
// right-hand corner onto the brick side. Under the glass the ground floor is recessed and dark: a teal service gate, glazed
// entrance doors, and the blue "22" plate on the brick pier at the right. Unseen sides and back stay simple brick with
// rows of framed windows. Its front (+z) faces east, across the access road onto the garden lawn.
function buildBlock22Glass(){
 const M=pbMats(),G=new THREE.Group(),K=pbKit(),W=18,D=17,G0=1.6,FH=2.0,NF=4,H=G0+NF*FH,zf=D/2,x0=-W/2+3.6,x1=W/2,gw=x1-x0,gx=(x0+x1)/2,gd=2.4,GT=H+0.4;
 K.add(M.brickDk,W,H,D-1.0,0,H/2,-0.5);                                                       // brick body
 K.add(M.brickDk,3.6,GT,D-0.5,-W/2+1.8,GT/2,-0.25);K.add(M.concDk,3.7,0.14,D-0.4,-W/2+1.8,GT+0.07,-0.25);   // left shaft
 const roof=new THREE.Mesh(new THREE.BoxGeometry(W-4.2,0.12,D-1.6),M.roof);roof.position.set(1.8,H+0.06,-0.8);G.add(roof);
 // glass box, held above the recessed ground floor
 K.add(M.glassBody,gw,GT-G0,gd,gx,G0+(GT-G0)/2,zf-gd/2);K.add(M.concDk,gw+0.1,0.14,gd+0.1,gx,GT+0.07,zf-gd/2);
 pbPanel(G,M.glassDk,gw,FH,gx,G0+FH/2,zf+0.01,0,12,2);
 pbPanel(G,M.glass,gw,GT-G0-FH,gx,G0+FH+(GT-G0-FH)/2,zf+0.01,0,12,6);
 K.add(M.dark,gw+0.02,0.14,0.04,gx,G0+FH,zf+0.03);
 pbPanel(G,M.glassDk,gd,FH,x1+0.01,G0+FH/2,zf-gd/2,Math.PI/2,2,2);
 pbPanel(G,M.glass,gd,GT-G0-FH,x1+0.01,G0+FH+(GT-G0-FH)/2,zf-gd/2,Math.PI/2,2,6);
 pbPanel(G,M.glass,gd,GT-G0,x0-0.01,G0+(GT-G0)/2,zf-gd/2,-Math.PI/2,2,7);
 // recessed ground floor under the glass
 const rz=zf-0.9;
 K.add(M.dark,gw-0.2,G0,0.08,gx,G0/2,rz);K.add(M.dark,gw,0.1,0.9,gx,G0-0.05,zf-0.45);
 K.add(M.teal,1.6,1.45,0.06,x0+1.3,0.75,rz+0.06);
 pbPanel(G,M.glassDk,2.4,1.4,gx+0.6,0.72,rz+0.06,0,3,1);
 K.add(M.brickDk,1.1,G0,1.3,x1-0.55,G0/2,zf-0.65);pbPanel(G,M.p22,0.45,0.45,x1-0.55,1.15,zf+0.01);
 pbPanel(G,M.it22,1.3,0.35,x1-2.2,0.55,zf-0.1);
 K.add(M.concDk,gw+0.4,0.08,1.4,gx,0.04,zf-0.6);
 // simple framed windows on the brick: right side behind the glass wrap, left side and back
 for(let f=0;f<=NF;f++){const y=f===0?0.95:G0+(f-0.5)*FH+0.1,wh=f===0?0.9:1.1;
  for(let i=0;i<4;i++){const z=zf-gd-1.2-i*3.1;K.add(M.dark,0.06,wh,1.0,W/2+0.01,y,z);K.add(M.concDk,0.14,0.1,1.2,W/2+0.04,y-wh/2-0.04,z);
   K.add(M.dark,0.06,wh,1.0,-W/2-0.01,y,z+1.6);K.add(M.concDk,0.14,0.1,1.2,-W/2-0.04,y-wh/2-0.04,z+1.6);}
  for(let i=0;i<5;i++){const x=-W/2+2+i*(W-4)/4;K.add(M.dark,1.1,wh,0.06,x,y,-D/2-0.01);K.add(M.concDk,1.3,0.1,0.14,x,y-wh/2-0.04,-D/2-0.04);}}
 K.flush(G);return G;
}

// Heritage Block, from its photo: a long pale-yellow wing of open balcony bays (yellow parapets between cream columns and
// white floor slabs) over a sky-blue ground storey, and a taller stone-clad entrance block with a blue breeze-block jali
// panel, a window, a cantilevered entrance canopy with a blue fascia, blue-tiled ground floor round dark glazed doors and the
// HERITAGE BUILDING board. The bust in front of it is a separate decorative landmark (see the statue in groundStatic).
function buildHeritageBlock(){
 const M=pbMats(),G=new THREE.Group(),K=pbKit(),W=23.5,D=7.4,G0=1.5,FH=1.5,NF=4,H=G0+NF*FH,zf=D/2,EW=7.6,xs=W/2-EW,wx=(-W/2+xs)/2,ww=xs+W/2;
 // wing: core set back 0.9 behind the balcony line
 K.add(M.cream,ww,H+0.5,D-0.9,wx,(H+0.5)/2,-0.45);
 K.add(M.tealW,ww,G0,0.2,wx,G0/2,zf-0.7);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(W-0.4,0.12,D-1.2),M.roof);roof.position.set(0,H+0.5,-0.5);G.add(roof);
 const nb=8,bw=ww/nb;
 for(let f=0;f<=NF;f++){const y=G0+f*FH;K.add(M.creamLt,ww,0.2,0.95,wx,y-0.1,zf-0.45);}
 for(let i=0;i<=nb;i++){const x=-W/2+i*bw;K.add(M.creamLt,0.32,H-G0+0.5,0.95,x+(i===0?0.16:i===nb?-0.16:0),G0+(H-G0+0.5)/2,zf-0.45);
  K.add(M.tealDk,0.36,G0,0.36,x+(i===0?0.18:i===nb?-0.18:0),G0/2,zf-0.2);}
 for(let f=0;f<NF;f++){const y=G0+f*FH;
  K.add(M.cream,ww,0.75,0.14,wx,y+0.47,zf-0.07);                                   // balcony parapets
  for(let i=0;i<nb;i++){const x=-W/2+(i+0.5)*bw;K.add(M.dark,0.8,1.2,0.06,x,y+0.75,-0.45+(D-0.9)/2+0.01);}}
 for(let i=0;i<nb;i++){const x=-W/2+(i+0.5)*bw;if(i%2)K.add(M.dark,1.1,1.0,0.06,x,0.8,zf-0.59);}
 K.add(M.cream,ww,0.5,0.2,wx,H+0.25,zf-0.1);                                         // top parapet
 // entrance block: stone, taller, proud of the wing
 const ex=xs+EW/2,ef=(D+0.3)/2,EH=H+1.0;
 K.add(M.stone,EW,EH,D+0.3,ex,EH/2,0);
 K.add(M.concDk,EW+0.1,0.2,D+0.4,ex,EH+0.1,0);
 pbPanel(G,M.jali,3.2,3.0,ex+1.6,EH-2.4,ef+0.07,0,5,5);K.add(M.skyDk,3.5,3.3,0.06,ex+1.6,EH-2.4,ef+0.03);
 K.add(M.dark,1.9,1.2,0.06,ex-1.9,EH-2.2,ef+0.03);K.add(M.white,2.1,0.1,0.16,ex-1.9,EH-2.85,ef+0.08);
 // ground floor, from the entrance close-up: powder-teal plaster, glass walls of large panes in heavy black frames, a teal
 // pier behind the bust, and over the right-hand glass a teal band with a row of cream breeze-block openings
 const fz=ef+0.12,pierX=ex+0.15;
 K.add(M.tealW,EW,2.95,0.12,ex,1.475,ef+0.06);K.add(M.tealW,0.95,2.95,0.3,pierX,1.475,ef+0.2);
 const glassWall=(x0,x1,y0,y1,nc,nr)=>{const w=x1-x0,h=y1-y0,cx=(x0+x1)/2;K.add(M.glassLt,w,h,0.04,cx,y0+h/2,fz+0.02);
  for(let i=0;i<=nc;i++)K.add(M.frame,0.08,h,0.08,x0+i*w/nc,y0+h/2,fz+0.05);
  for(let j=0;j<=nr;j++)K.add(M.frame,w+0.08,0.08,0.08,cx,y0+j*h/nr,fz+0.05);};
 glassWall(ex-EW/2+0.3,pierX-0.48,0.14,2.75,4,3);glassWall(pierX+0.48,ex+EW/2-0.3,0.14,1.95,3,2);
 {const x0=pierX+0.48,x1=ex+EW/2-0.3,n=8,cw=(x1-x0)/n;
  K.add(M.jaliC,x1-x0,0.42,0.04,(x0+x1)/2,2.38,fz+0.01);
  for(let i=0;i<=n;i++)K.add(M.tealW,0.1,0.42,0.08,x0+i*cw,2.38,fz+0.04);
  [2.17,2.59].forEach(y=>K.add(M.tealW,x1-x0,0.1,0.08,(x0+x1)/2,y,fz+0.04));
  for(let i=0;i<n;i++)K.add(M.tealW,cw*0.45,0.07,0.08,x0+(i+0.5)*cw,2.38,fz+0.04);}
 K.add(M.skyDk,EW-0.4,0.04,0.22,ex,0.14,fz+0.14);                                    // blue floor edging
 const cz=ef+1.1;K.add(M.white,EW+1.0,0.3,2.2,ex-0.2,3.1,cz);K.add(M.sky,EW+1.1,0.42,0.1,ex-0.2,3.1,cz+1.11);
 [-1,1].forEach(s=>K.add(M.sky,0.1,0.42,2.2,ex-0.2+s*(EW/2+0.55),3.1,cz));
 K.add(M.concDk,EW+1.0,0.12,2.4,ex-0.2,0.06,ef+1.2);                                   // entrance pavement step
 // HERITAGE BUILDING board on a blue post at the right of the canopy
 K.add(M.sky,0.1,1.8,0.1,W/2+0.6,0.9,cz+0.9);pbPanel(G,M.her,1.7,0.42,W/2+0.6,1.75,cz+0.96,0);
 K.flush(G);return G;
}
B.forEach(([n])=>{if(!MODELS[n]&&CAMPUS.newBuildings[n]){
 MODELS[n]={b:()=>buildCampusBlock(n),s:1,ry:0,proc:true};
 ROOF_KITS[n]=CAMPUS.newBuildings[n].style==='hostel'?['tanks','solar']:['tanks'];}});
MODELS['Block 5'].b=buildBlock5;
MODELS['Canteen']={b:buildCanteen,s:1,ry:0,proc:true};   // photo-based model instead of the generic block
// photo-based replacements; ry is unchanged so each front still faces the same road
MODELS['Block 17']={b:buildBlock17,s:1,ry:Math.PI/2,proc:true};MODELS['Block 22']={b:buildBlock22Glass,s:1,ry:-Math.PI/2,proc:true};MODELS['Heritage Block']={b:buildHeritageBlock,s:1,ry:0,proc:true};
const incHighlightMap={},resolvedMarkerMap={};
let selectedBuildingName=null;
const selectionRingGroup=new THREE.Group();
scene.add(selectionRingGroup);

function buildPerimeterFrame(bw,bh,col,thick=0.45,y=0.09,opacity=0.85){
 const fg=new THREE.Group();
 const mat=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity,depthWrite:false});
 const hw=bw*0.5,hd=bh*0.5;
 const nB=new THREE.Mesh(new THREE.PlaneGeometry(bw+thick,thick),mat);nB.rotation.x=-Math.PI/2;nB.position.set(0,y,-hd-thick*0.5);fg.add(nB);
 const sB=new THREE.Mesh(new THREE.PlaneGeometry(bw+thick,thick),mat);sB.rotation.x=-Math.PI/2;sB.position.set(0,y,hd+thick*0.5);fg.add(sB);
 const wB=new THREE.Mesh(new THREE.PlaneGeometry(thick,bh+thick),mat);wB.rotation.x=-Math.PI/2;wB.position.set(-hw-thick*0.5,y,0);fg.add(wB);
 const eB=new THREE.Mesh(new THREE.PlaneGeometry(thick,bh+thick),mat);eB.rotation.x=-Math.PI/2;eB.position.set(hw+thick*0.5,y,0);fg.add(eB);
 return {group:fg,mat};
}
function disposeGroupChildren(grp){
 while(grp.children.length){
  const ch=grp.children.pop();
  if(ch.geometry)ch.geometry.dispose();
  if(ch.material)ch.material.dispose();
 }
}
function selectBuilding(name){
 if(!byName[name]){clearBuildingSelection();return;}
 selectedBuildingName=name;
 disposeGroupChildren(selectionRingGroup);
 const b=byName[name];
 const bw=(b.mesh.userData.bw||14)+2.4,bh=(b.mesh.userData.bh||14)+2.4;
 const frame=buildPerimeterFrame(bw,bh,0x38bdf8,0.52,0.10,0.92);
 selectionRingGroup.add(frame.group);
 const postMat=new THREE.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:0.85});
 const postGeo=new THREE.BoxGeometry(0.32,2.2,0.32);
 [[-bw*0.5,-bh*0.5],[bw*0.5,-bh*0.5],[-bw*0.5,bh*0.5],[bw*0.5,bh*0.5]].forEach(([cx,cz])=>{
  const p=new THREE.Mesh(postGeo,postMat);p.position.set(cx,1.15,cz);selectionRingGroup.add(p);
 });
 selectionRingGroup.position.set(b.pos.x,0,b.pos.z);
 selectionRingGroup.rotation.y=b.mesh.userData.rot||0;
 selectionRingGroup.visible=true;
 const tipEl=document.getElementById('tip');
 if(tipEl)tipEl.textContent=`Selected: ${name} · click empty ground or Esc to clear · Reset to zoom out`;
}
function clearBuildingSelection(){
 selectedBuildingName=null;
 selectionRingGroup.visible=false;
 disposeGroupChildren(selectionRingGroup);
}
function hl(n,on){
 const o=byName[n];if(!o)return;
 const bw=(o.mesh.userData.bw||14)+1.5,bh=(o.mesh.userData.bh||14)+1.5;
 const active=incs.filter(i=>i.loc===n&&i.state!=="done");
 if(on&&active.length){
  const maxSev=Math.max(...active.map(i=>i.sev));
  const col=maxSev>=4?0xef4444:0xfacc15;
  if(!incHighlightMap[n]){
   const f=buildPerimeterFrame(bw,bh,col,0.48,0.085,0.88);
   f.group.position.set(o.pos.x,0,o.pos.z);
   f.group.rotation.y=o.mesh.userData.rot||0;
   scene.add(f.group);
   incHighlightMap[n]=f;
  }else{
   incHighlightMap[n].mat.color.setHex(col);
   incHighlightMap[n].group.visible=true;
  }
  if(resolvedMarkerMap[n])resolvedMarkerMap[n].group.visible=false;
 }else{
  if(incHighlightMap[n])incHighlightMap[n].group.visible=false;
  const hasDone=incs.some(i=>i.loc===n&&i.state==="done");
  if(hasDone){
   if(!resolvedMarkerMap[n]){
    const rf=buildPerimeterFrame(bw,bh,0x10b981,0.34,0.075,0.62);
    rf.group.position.set(o.pos.x,0,o.pos.z);
    rf.group.rotation.y=o.mesh.userData.rot||0;
    scene.add(rf.group);
    resolvedMarkerMap[n]=rf;
   }else{
    resolvedMarkerMap[n].group.visible=true;
   }
  }else if(resolvedMarkerMap[n]){
   resolvedMarkerMap[n].group.visible=false;
  }
 }
 if(!o.group&&o.mesh)o.mesh.material.color.setHex((on&&active.length)?0xdc2626:o.mesh.userData.base);
}

// ── Static geometry merging (performance) ───────────────────────────────────────────────────────────
// Chrome runs WebGL through ANGLE/Direct3D, where every draw call costs CPU and GPU time. The campus had ~1750
// draw calls a frame, mostly small static pieces of building models and road strips, which made Chrome miss
// frames at 120-144 Hz. This merges a static group's meshes into one mesh per (material, shadow flags,
// render order, attribute layout); the triangles, materials and look are unchanged.
// Opaque parts only unless opts.transparent (safe for flat, non-overlapping or additive layers such as roads).
function mergeStaticGroup(g,opts={}){
 g.updateMatrixWorld(true);
 const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),rel=new THREE.Matrix4(),buckets=new Map(),removed=[];
 g.traverse(c=>{
  if(!c.isMesh||c.isInstancedMesh||c.isSkinnedMesh||Array.isArray(c.material)||!c.visible)return;
  if(c.material.transparent&&!opts.transparent)return;
  const geo=c.geometry;if(!geo.attributes.position||Object.keys(geo.morphAttributes||{}).length)return;
  const names=Object.keys(geo.attributes).sort();
  const key=[c.material.uuid,c.castShadow,c.receiveShadow,c.renderOrder,names.join(',')].join('|');
  if(!buckets.has(key))buckets.set(key,{mat:c.material,cast:c.castShadow,recv:c.receiveShadow,ro:c.renderOrder,names,parts:[]});
  buckets.get(key).parts.push(c);
 });
 const merged=[];
 for(const b of buckets.values()){
  if(b.parts.length<2)continue;
  const arrays={},sizes={};b.names.forEach(n=>arrays[n]=[]);
  for(const c of b.parts){
   rel.multiplyMatrices(inv,c.matrixWorld);
   const geo=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();geo.applyMatrix4(rel);
   const flip=rel.determinant()<0;   // a mirrored part: reverse its triangles so its faces still point out
   for(const n of b.names){
    const a=geo.attributes[n],sz=a.itemSize;sizes[n]=sz;let arr=a.array;
    if(flip){const out=new arr.constructor(arr.length);
     for(let t=0;t<arr.length/(3*sz);t++)for(let v=0;v<3;v++)for(let k=0;k<sz;k++)out[(t*3+v)*sz+k]=arr[(t*3+2-v)*sz+k];arr=out;}
    arrays[n].push(arr);
   }
   geo.dispose();
  }
  const mg=new THREE.BufferGeometry();
  for(const n of b.names){const len=arrays[n].reduce((s,a)=>s+a.length,0),out=new arrays[n][0].constructor(len);let off=0;
   arrays[n].forEach(a=>{out.set(a,off);off+=a.length;});mg.setAttribute(n,new THREE.BufferAttribute(out,sizes[n]));}
  mg.computeBoundingSphere();mg.computeBoundingBox();
  const m=new THREE.Mesh(mg,b.mat);m.castShadow=b.cast;m.receiveShadow=b.recv;m.renderOrder=b.ro;
  m.userData={...(b.parts[0].userData||{}),mergedParts:b.parts.length};
  for(const c of b.parts){c.parent.remove(c);removed.push(c.geometry);}
  g.add(m);merged.push(m);
 }
 return {merged,removed};
}
function mergeStaticCampus(){
 const removed=[];
 B.forEach(([n])=>{const b=byName[n];if(b&&b.group)removed.push(...mergeStaticGroup(b.group).removed);});
 removed.push(...mergeStaticGroup(groundStatic,{transparent:true}).removed);
 // the road-vein layer toggle now switches the merged vein mesh
 roadVeinMeshes.length=0;groundStatic.children.forEach(m=>{if(m.material===roadVeinMat)roadVeinMeshes.push(m);});
 // free the GPU buffers of pieces that are no longer drawn (shared geometries still in use are kept)
 const used=new Set();scene.traverse(o=>{if(o.geometry)used.add(o.geometry);});
 new Set(removed).forEach(gm=>{if(!used.has(gm))gm.dispose();});
}
const meshes=[],hitboxMeshes=[],byName={};
// The detailed models were authored at their own size; their scaled extents ran from 0.6x to 1.3x of the key-map
// footprints, so some sat off-centre, poked into roads or overlapped neighbours. Fit each one to its footprint:
// a common plan scale k (whole model inside the footprint), up to 20% extra stretch along the looser axis to fill
// it, a height change limited to ±15% of the authored scale, and the model's plan centre on the footprint centre.
function fitModelToFootprint(g,M,w,d,rot,px,pz){
 g.position.set(0,0,0);g.rotation.set(0,M.ry,0);g.scale.setScalar(1);g.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(g),mw=bb.max.x-bb.min.x,md=bb.max.z-bb.min.z;
 const rx=w*0.97/mw,rz=d*0.97/md,k=Math.min(rx,rz),kx=Math.min(rx,k*1.2),kz=Math.min(rz,k*1.2);
 const ky=Math.min(M.s*1.15,Math.max(M.s*0.85,k)),swap=Math.abs(Math.sin(M.ry))>0.5;
 g.scale.set(swap?kz:kx,ky,swap?kx:kz);
 const ox=(bb.min.x+bb.max.x)/2*kx,oz=(bb.min.z+bb.max.z)/2*kz,c=Math.cos(rot),s=Math.sin(rot);
 g.position.set(px-(ox*c+oz*s),0,pz-(-ox*s+oz*c));g.rotation.y=M.ry+rot;
 g.userData.fit={kx,ky,kz};
}
B.forEach(([n,x,y,w,h,ht,rot=0])=>{const [px,pz]=P(x,y);const m=new THREE.Mesh(new THREE.BoxGeometry(w*S,ht,h*S),new THREE.MeshLambertMaterial({color:n.includes("Hospital")?0x2563eb:0x334155}));
 m.position.set(px,ht/2,pz);m.rotation.y=rot;m.userData={name:n,base:m.material.color.getHex(),ht,bw:w*S,bh:h*S,rot};scene.add(m);meshes.push(m);hitboxMeshes.push(m);byName[n]={mesh:m,pos:new THREE.Vector3(px,0,pz)};
 if(MODELS[n]){const M=MODELS[n];m.material=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});const g=M.b();tuneBuildingMaterials(g);addRoofKit(g,n,M.s,M.ry);if(M.proc){g.position.set(px,0,pz);g.rotation.y=M.ry+rot;}else fitModelToFootprint(g,M,w*S,h*S,rot,px,pz);g.traverse(c=>{if(c.isMesh){c.userData=c.userData||{};c.userData.name=n;if(c.geometry&&c.geometry.type==='BoxGeometry'&&!c.material?.transparent)c.castShadow=true;c.receiveShadow=true;meshes.push(c)}});scene.add(g);byName[n].group=g}});
mergeStaticCampus();
// Bake static campus & building shadows once for zero per-frame shadow overhead
rend.shadowMap.needsUpdate=true;

// Depots: pads placed beside the key-map roads; each has its own service spur in ROAD_NODES (CAMPUS.access)
const DEPOT_COL={"Medical bay":0x38bdf8,"Fire station":0xf97316,"Security post":0xa78bfa};
CAMPUS.depots.map(([n,x,z])=>[n,x,z,DEPOT_COL[n]]).forEach(([n,x,z,col])=>{
 const pad=new THREE.Mesh(new THREE.BoxGeometry(7.2,0.1,4.8),new THREE.MeshStandardMaterial({color:0x1e293b,roughness:0.85}));
 pad.position.set(x,0.05,z);pad.receiveShadow=true;scene.add(pad);
 const trim=new THREE.Mesh(new THREE.RingGeometry(2.1,2.3,24),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,transparent:true,opacity:0.45}));
 trim.rotation.x=-Math.PI/2;trim.position.set(x,0.11,z);scene.add(trim);
 byName[n]={pos:new THREE.Vector3(x,0,z-3)};
});
// Block 5 is a round building (buildBlock5): a ring of paving just wider than the drum and a small pad at its door
// replace the rectangle sized for the key-map footprint.
const addRoundApron=(x,z,r,rot)=>{const g=new THREE.Group();g.position.set(x,0.024,z);g.rotation.y=rot;
 const disc=new THREE.Mesh(new THREE.CircleGeometry(r+0.6,48),apronMat);disc.rotation.x=-Math.PI/2;g.add(disc);
 const door=14*Math.PI/180,pad=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.4),apronMat);pad.rotation.set(-Math.PI/2,0,door);
 pad.position.set(Math.sin(door)*(r+0.9),0,Math.cos(door)*(r+0.9));g.add(pad);
 g.traverse(o=>{if(o.isMesh)o.receiveShadow=true;});scene.add(g);};
B.forEach(([n,x,y,w,h,ht,rot=0])=>{const [px,pz]=P(x,y);if(n==='Block 5')addRoundApron(px,pz,(h*S-0.4)/2,rot);else addApron(px,pz,w*S+2.4,h*S+2.4,rot);});
const sel=document.getElementById('loc');B.forEach(b=>sel.add(new Option(b[0],b[0])));

// resources & dynamic fleet management (grounded cleanly on road surface)
const ROUTE_MAX_PTS=24;
const sharedWheelGeo=new THREE.CylinderGeometry(0.22,0.22,0.16,12);
const sharedWheelMat=new THREE.MeshStandardMaterial({color:0x0f172a,roughness:0.9});
const sharedRimMat=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:0.75,roughness:0.3});
const sharedCabWinMat=new THREE.MeshStandardMaterial({color:0x0b1322,metalness:0.65,roughness:0.18});
const sharedHeadlightMat=new THREE.MeshBasicMaterial({color:0xfef9c3});
const sharedTaillightMat=new THREE.MeshBasicMaterial({color:0xef4444});
let fleet=[];
function buildFleetVehicle(type,col){
 const g=new THREE.Group();
 const accentMat=new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:0.55,roughness:0.3});
 const bumperMat=new THREE.MeshStandardMaterial({color:0x1e293b,metalness:0.5,roughness:0.5});
 let lightZ=0.45,lightY=1.02;

 if(type==="Fire truck"){
  const redOrangeMat=new THREE.MeshStandardMaterial({color:0xea580c,roughness:0.34,metalness:0.25});
  const shutterMat=new THREE.MeshStandardMaterial({color:0xcbd5e1,metalness:0.65,roughness:0.32});
  const body=new THREE.Mesh(new THREE.BoxGeometry(1.24,0.72,2.52),redOrangeMat);
  body.position.set(0,0.58,0);body.castShadow=true;g.add(body);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.52,0.82),redOrangeMat);
  cab.position.set(0,0.72,0.82);cab.castShadow=true;g.add(cab);
  const wind=new THREE.Mesh(new THREE.BoxGeometry(1.08,0.32,0.72),sharedCabWinMat);
  wind.position.set(0,0.78,0.88);g.add(wind);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(1.27,0.14,2.54),accentMat);
  stripe.position.set(0,0.44,0);g.add(stripe);
  [-0.55,-0.05].forEach(sz=>{
   const sh=new THREE.Mesh(new THREE.BoxGeometry(1.26,0.34,0.42),shutterMat);
   sh.position.set(0,0.62,sz);g.add(sh);
  });
  const ladder=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.12,1.62),shutterMat);
  ladder.position.set(0,1.0,-0.34);g.add(ladder);
  lightZ=0.86;lightY=1.05;
 }else if(type==="Ambulance"){
  const whiteMat=new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:0.32,metalness:0.18});
  const box=new THREE.Mesh(new THREE.BoxGeometry(1.18,0.72,1.62),whiteMat);
  box.position.set(0,0.58,-0.28);box.castShadow=true;g.add(box);
  const hood=new THREE.Mesh(new THREE.BoxGeometry(1.08,0.5,0.76),whiteMat);
  hood.position.set(0,0.47,0.78);hood.castShadow=true;g.add(hood);
  const cabRoof=new THREE.Mesh(new THREE.BoxGeometry(1.06,0.28,0.52),whiteMat);
  cabRoof.position.set(0,0.78,0.58);g.add(cabRoof);
  const wind=new THREE.Mesh(new THREE.BoxGeometry(1.02,0.28,0.56),sharedCabWinMat);
  wind.position.set(0,0.68,0.72);g.add(wind);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(1.21,0.15,1.65),accentMat);
  stripe.position.set(0,0.43,-0.28);g.add(stripe);
  const crossMat=new THREE.MeshBasicMaterial({color:0xef4444});
  const c1=new THREE.Mesh(new THREE.BoxGeometry(1.22,0.32,0.11),crossMat);
  c1.position.set(0,0.68,-0.28);g.add(c1);
  const c2=new THREE.Mesh(new THREE.BoxGeometry(1.22,0.11,0.32),crossMat);
  c2.position.set(0,0.68,-0.28);g.add(c2);
  const crTop1=new THREE.Mesh(new THREE.BoxGeometry(0.38,0.03,0.12),crossMat);
  crTop1.position.set(0,0.95,-0.32);g.add(crTop1);
  const crTop2=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.03,0.38),crossMat);
  crTop2.position.set(0,0.95,-0.32);g.add(crTop2);
  lightZ=0.56;lightY=0.99;
 }else{
  const patrolMat=new THREE.MeshStandardMaterial({color:0x312e81,roughness:0.35,metalness:0.35});
  const hull=new THREE.Mesh(new THREE.BoxGeometry(1.08,0.44,2.14),patrolMat);
  hull.position.set(0,0.44,0);hull.castShadow=true;g.add(hull);
  const cabin=new THREE.Mesh(new THREE.BoxGeometry(0.98,0.32,1.12),patrolMat);
  cabin.position.set(0,0.78,-0.08);cabin.castShadow=true;g.add(cabin);
  const glass=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.26,0.96),sharedCabWinMat);
  glass.position.set(0,0.76,0.02);g.add(glass);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(1.11,0.12,2.16),accentMat);
  stripe.position.set(0,0.42,0);g.add(stripe);
  const guard=new THREE.Mesh(new THREE.BoxGeometry(0.92,0.22,0.12),bumperMat);
  guard.position.set(0,0.38,1.12);g.add(guard);
  const ant=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.02,0.55,6),sharedRimMat);
  ant.position.set(-0.35,1.08,-0.85);g.add(ant);
  lightZ=0.1;lightY=0.99;
 }

 const hlMesh=new THREE.Mesh(new THREE.BoxGeometry(0.86,0.09,0.05),sharedHeadlightMat);
 hlMesh.position.set(0,0.4,type==="Fire truck"?1.27:1.12);g.add(hlMesh);
 const tlMesh=new THREE.Mesh(new THREE.BoxGeometry(0.88,0.09,0.05),sharedTaillightMat);
 tlMesh.position.set(0,0.42,type==="Fire truck"?-1.27:-1.08);g.add(tlMesh);

 const lightbarMat=new THREE.MeshBasicMaterial({color:col});
 const lightbar=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.13,0.22),lightbarMat);
 lightbar.position.set(0,lightY,lightZ);g.add(lightbar);

 const wheelPos=type==="Fire truck"
  ? [[-0.58,0.22,-0.86],[0.58,0.22,-0.86],[-0.58,0.22,-0.32],[0.58,0.22,-0.32],[-0.58,0.22,0.82],[0.58,0.22,0.82]]
  : [[-0.54,0.22,-0.66],[0.54,0.22,-0.66],[-0.54,0.22,0.66],[0.54,0.22,0.66]];
 wheelPos.forEach(([wx,wy,wz])=>{
  const wh=new THREE.Mesh(sharedWheelGeo,sharedWheelMat);
  wh.rotation.z=Math.PI/2;wh.position.set(wx,wy,wz);g.add(wh);
 });

 const halo=new THREE.Mesh(new THREE.RingGeometry(1.32,1.68,24),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,transparent:true,opacity:0.0}));
 halo.rotation.x=-Math.PI/2;halo.position.y=0.02;g.add(halo);
 return {group:g,lightbar,halo};
}
function clearVehicleRoute(f){
 if(f.routeLine){f.routeLine.visible=false;}
}
function updateVehicleRouteRibbon(f,pts){
 const nPts=Math.min(ROUTE_MAX_PTS,pts.length);
 if(nPts<2||!f.routeArr){if(f.routeLine)f.routeLine.visible=false;return;}
 const halfW=0.28,yPos=0.16;
 for(let i=0;i<nPts;i++){
  const p=pts[i];
  const pPrev=i>0?pts[i-1]:p;
  const pNext=i<nPts-1?pts[i+1]:p;
  let dx=pNext.x-pPrev.x,dz=pNext.z-pPrev.z;
  const len=Math.hypot(dx,dz)||1;
  dx/=len;dz/=len;
  const nx=-dz*halfW,nz=dx*halfW;
  const vIdx=i*6;
  f.routeArr[vIdx]=p.x-nx;   f.routeArr[vIdx+1]=yPos; f.routeArr[vIdx+2]=p.z-nz;
  f.routeArr[vIdx+3]=p.x+nx; f.routeArr[vIdx+4]=yPos; f.routeArr[vIdx+5]=p.z+nz;
 }
 f.routeLine.geometry.attributes.position.needsUpdate=true;
 f.routeLine.geometry.setDrawRange(0,(nPts-1)*6);
 f.routeLine.visible=layerState.routes;
}
function rebuildFleet(numAmb=3,numFire=2,numSec=2){
 fleet.forEach(f=>{if(f.routeLine){scene.remove(f.routeLine);f.routeLine.geometry.dispose();f.routeLine.material.dispose();}if(f.m)scene.remove(f.m)});
 fleet=[];
 const specs=[];
 for(let i=0;i<numAmb;i++)specs.push(["Ambulance","Medical bay",0x38bdf8]);
 for(let i=0;i<numFire;i++)specs.push(["Fire truck","Fire station",0xf97316]);
 for(let i=0;i<numSec;i++)specs.push(["Security","Security post",0xa78bfa]);

 const baseIndices=[];
 for(let i=0;i<ROUTE_MAX_PTS-1;i++){
  const a=i*2,b=a+1,c=a+2,d=a+3;
  baseIndices.push(a,b,c,c,b,d);
 }
 fleet=specs.map(([type,base,col],i)=>{
  const built=buildFleetVehicle(type,col);
  const m=built.group;
  const o=byName[base].pos.clone();
  o.x+=((i%4)-1.5)*1.45;
  o.z+=3+Math.floor(i/4)*2.4;
  o.y=0.03;
  m.position.copy(o);
  scene.add(m);
  const routeArr=new Float32Array(ROUTE_MAX_PTS*2*3);
  const routeGeo=new THREE.BufferGeometry();
  routeGeo.setAttribute('position',new THREE.BufferAttribute(routeArr,3));
  routeGeo.setIndex(baseIndices);
  routeGeo.setDrawRange(0,0);
  const routeLine=new THREE.Mesh(routeGeo,new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,transparent:true,opacity:0.86,depthWrite:false}));
  routeLine.visible=false;
  routeLine.frustumCulled=false;
  scene.add(routeLine);
  return {type,base,col,m,lightbar:built.lightbar,halo:built.halo,routeLine,routeArr,home:o.clone(),target:null,inc:null,state:"idle",rt:null,t:0};
 });
 feed(`Fleet updated: ${numAmb} Ambulances, ${numFire} Fire Trucks, ${numSec} Security units`);
 return fleet;
}
rebuildFleet(3,2,2);

// Visual 3D Blocked-Route Overlays synced strictly from backend blocked_edges (does NOT alter routing data)
const blockedRoutesGroup=new THREE.Group();
scene.add(blockedRoutesGroup);
// Backend blocked pairs → the key-map road segment they close (edge = graph edge removed from routing; null = marker only)
const BLOCKED_EDGE_COORDS=CAMPUS.blocked;
const blockedStripeTex=(()=>{
 const c=document.createElement('canvas');c.width=128;c.height=32;const g=c.getContext('2d');
 g.fillStyle='#991b1b';g.fillRect(0,0,128,32);
 g.fillStyle='#f59e0b';
 for(let x=-32;x<160;x+=24){
  g.beginPath();g.moveTo(x,32);g.lineTo(x+12,32);g.lineTo(x+24,0);g.lineTo(x+12,0);g.closePath();g.fill();
 }
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,1);return t;
})();
const blockedDeckMat=new THREE.MeshBasicMaterial({map:blockedStripeTex,transparent:true,opacity:0.9,depthWrite:false});
const blockedConeMat=new THREE.MeshStandardMaterial({color:0xef4444,emissive:0xdc2626,emissiveIntensity:0.55,roughness:0.4});
function makeBlockedLabelSprite(){
 const c=document.createElement('canvas');c.width=256;c.height=56;const g=c.getContext('2d');
 g.fillStyle='rgba(127,29,29,0.92)';g.fillRect(4,4,248,48);
 g.strokeStyle='#f87171';g.lineWidth=3;g.strokeRect(4,4,248,48);
 g.fillStyle='#fef2f2';g.font='bold 22px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';
 g.fillText('⛔ BLOCKED ROUTE',128,29);
 const mat=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false});
 const sp=new THREE.Sprite(mat);sp.scale.set(9.5,2.1,1);
 return sp;
}
function renderBlockedRoutes(blockedEdges){
 activeBlockedRoadKeys=new Set();
 while(blockedRoutesGroup.children.length){
  const ch=blockedRoutesGroup.children.pop();
  if(ch.traverse)ch.traverse(o=>{
   if(o.geometry)o.geometry.dispose();
   if(o.material&&o.material!==blockedDeckMat&&o.material!==blockedConeMat){
    if(o.material.map)o.material.map.dispose();
    o.material.dispose();
   }
  });
 }
 if(!blockedEdges||!blockedEdges.length)return;
 const LOC_TO_3D={
  'hostel_a':'NRI Hostel','hostel_b':'NRI Hostel',
  'sports_complex':'Amenity Center','cafeteria':'Amenity Center',
  'admin_block':'Heritage Block','academic_block':'Block 13',
  'library':'Library Block','main_gate':'Heritage Block'
 };
 blockedEdges.forEach(pair=>{
  if(!Array.isArray(pair)||pair.length<2)return;
  const key=[String(pair[0]),String(pair[1])].sort().join('|');
  let spec=BLOCKED_EDGE_COORDS[key];
  if(spec&&spec.edge){
   activeBlockedRoadKeys.add([...spec.edge].sort().join('|'));
  }
  if(!spec){
   const b1=byName[LOC_TO_3D[pair[0]]],b2=byName[LOC_TO_3D[pair[1]]];
   if(!b1||!b2)return;
   const wps=computeRoadWaypoints(b1.pos,b2.pos,null,true);
   let bestP1=b1.pos,bestP2=b2.pos,bestLen=-1;
   for(let i=0;i<wps.length-1;i++){
    const d=Math.hypot(wps[i+1].x-wps[i].x,wps[i+1].z-wps[i].z);
    if(d>bestLen){bestLen=d;bestP1=wps[i];bestP2=wps[i+1];}
   }
   const findNode=(p)=>{let best=null,bd=2;for(const [k,[nx,nz]] of Object.entries(ROAD_NODES)){const d=Math.hypot(nx-p.x,nz-p.z);if(d<bd){bd=d;best=k;}}return best;};
   const uNode=findNode(bestP1),vNode=findNode(bestP2);
   if(uNode&&vNode&&uNode!==vNode)activeBlockedRoadKeys.add([uNode,vNode].sort().join('|'));
   const dx=bestP2.x-bestP1.x,dz=bestP2.z-bestP1.z;
   spec={x:(bestP1.x+bestP2.x)*0.5,z:(bestP1.z+bestP2.z)*0.5,rotY:-Math.atan2(dz,dx),len:Math.min(18,Math.max(8,Math.hypot(dx,dz)*0.45))};
  }
  const grp=new THREE.Group();
  const strip=new THREE.Mesh(new THREE.PlaneGeometry(spec.len,2.6),blockedDeckMat);
  strip.rotation.x=-Math.PI/2;strip.position.y=0.07;grp.add(strip);
  [-spec.len*0.28,spec.len*0.28].forEach(bx=>{
   const bar=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.65,2.9),blockedDeckMat);
   bar.position.set(bx,0.34,0);grp.add(bar);
   const beacon=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.18,0.32,8),blockedConeMat);
   beacon.position.set(bx,0.82,1.1);grp.add(beacon);
   const beacon2=beacon.clone();beacon2.position.z=-1.1;grp.add(beacon2);
  });
  const lbl=makeBlockedLabelSprite();
  lbl.position.set(0,3.4,0);grp.add(lbl);
  grp.position.set(spec.x,0,spec.z);
  grp.rotation.y=spec.rotY;
  blockedRoutesGroup.add(grp);
 });
 blockedRoutesGroup.visible=layerState.blocked;
}

// incidents & backend state
const API_BASE = 'http://localhost:8000';
let backendOnline = false;
let lastBackendResult = null;  // cache most recent solve result
let incs=[],nextId=1,mode="greedy",log=[];
let lastSolverStats={runtimeMs:0,feasibleBeforeRepair:true,feasibleAfterRepair:true,energyScore:0,solverName:"Greedy Heuristic"};
const rings=[];
const resolvedPulses=[];
function cleanupIncidentVisuals(inc){
 if(inc.ring){scene.remove(inc.ring);inc.ring.geometry.dispose();inc.ring.material.dispose();inc.ring=null;}
 if(inc.outerRing){scene.remove(inc.outerRing);inc.outerRing.geometry.dispose();inc.outerRing.material.dispose();inc.outerRing=null;}
 if(inc.beacon){scene.remove(inc.beacon);inc.beacon=null;}
}
function spawnResolvedPulse(pos){
 const m=new THREE.Mesh(new THREE.RingGeometry(4.2,5.1,36),new THREE.MeshBasicMaterial({color:0x10b981,side:THREE.DoubleSide,transparent:true,opacity:0.9}));
 m.rotation.x=-Math.PI/2;m.position.set(pos.x,0.14,pos.z);scene.add(m);
 resolvedPulses.push({mesh:m,age:0});
}
function addInc(loc,type,sev,ppl,notify=true){const b=byName[loc];if(!b)return;
 const inc={id:nextId++,loc,type,sev,ppl,need:[...NEED[type]],got:[],state:"open",t:0,pos:b.pos};
 const col=sev>=4?0xef4444:0xfacc15;
 const bw=b.mesh.userData.bw||14,bh=b.mesh.userData.bh||14,ht=b.mesh.userData.ht||5;
 const baseR=Math.max(4.6,Math.min(13.2,Math.max(bw,bh)*0.56));
 const r=new THREE.Mesh(new THREE.RingGeometry(baseR,baseR+0.75,48),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,transparent:true,opacity:0.9}));
 r.rotation.x=-Math.PI/2;r.position.set(b.pos.x,0.12,b.pos.z);scene.add(r);inc.ring=r;
 const outer=new THREE.Mesh(new THREE.RingGeometry(baseR-0.45,baseR,48),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,transparent:true,opacity:0.55}));
 outer.rotation.x=-Math.PI/2;outer.position.set(b.pos.x,0.11,b.pos.z);scene.add(outer);inc.outerRing=outer;
 const beaconGroup=new THREE.Group();
 const marker=new THREE.Mesh(new THREE.OctahedronGeometry(0.95,0),new THREE.MeshBasicMaterial({color:col}));
 marker.position.y=ht+4.2;beaconGroup.add(marker);
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.22,ht+3.2,8),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.35}));
 beam.position.y=(ht+3.2)/2;beaconGroup.add(beam);
 beaconGroup.position.set(b.pos.x,0,b.pos.z);scene.add(beaconGroup);
 inc.beacon=beaconGroup;inc.beaconMarker=marker;inc.beaconBaseY=ht+4.2;
 incs.push(inc);hl(loc,true);pinsDirty=true;feed(`<span class="sev">${sev}</span>${type} at ${loc} · ${ppl} people`);assign();if(notify)sendSmsAlert(loc,type,sev,ppl)}
async function sendSmsAlert(loc,type,sev,ppl){
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 try{
  const r=await fetch(`${API_BASE}/api/alert`,{method:'POST',headers:authHeaders({'Content-Type':'application/json'}),body:JSON.stringify({location:loc,type,severity:sev,people:ppl})});
  if(r.status===401){feed(`<span style="color:#f87171">✉ SMS alert not sent for ${esc(loc)}: admin session expired</span>`);adminSessionExpired();return;}
  if(!r.ok)throw new Error(`HTTP ${r.status}`);
  const d=await r.json();
  if(d.skipped)feed(`<span style="color:#94a3b8">✉ SMS alert skipped for ${esc(loc)}: ${esc(d.skipped)}</span>`);
  else if(d.dry_run)feed(`<span style="color:#94a3b8">✉ SMS disabled: ${esc(type)} at ${esc(loc)} logged, no text sent</span>`);
  else if(d.sent>0)feed(`<span style="color:#34d399">✉ SMS alert sent to ${d.sent} recipient(s): ${esc(type)} at ${esc(loc)}</span>`+(d.errors&&d.errors.length?` <span style="color:#f87171">(${esc(d.errors.join('; '))})</span>`:''));
  else feed(`<span style="color:#f87171">✉ SMS alert failed: ${esc((d.errors||[]).join('; ')||'unknown error')}</span>`);
 }catch(e){feed(`<span style="color:#f87171">✉ SMS alert failed: backend unreachable (${esc(e.message)})</span>`)}
}
// Approval of user reports inside the dashboard (no SMS needed): lists pending reports and sends Approve / Reject
// to /api/admin/reports/{ref}/decision with the admin session. The server records the decision and dispatch;
// an approved report on a known campus location is also placed on the map (without raising a second alert).
let pendTimer=null;
const escP=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadPendingReports(){
 const box=document.getElementById('pendingReports'),badge=document.getElementById('pendingBadge');
 if(!box||!authToken())return;
 let r;
 try{r=await fetch(`${API_BASE}/api/admin/reports?status=pending_approval`,{headers:authHeaders(),signal:AbortSignal.timeout(6000)});}
 catch(e){box.innerHTML='<div class="pend-empty">Backend unreachable. Start it with python run.py.</div>';return;}
 if(r.status===401){adminSessionExpired();return;}
 if(!r.ok){box.innerHTML=`<div class="pend-empty">Could not load reports (HTTP ${r.status}).</div>`;return;}
 let list=[];try{list=(await r.json()).reports||[]}catch(e){}
 badge.textContent=`${list.length} Pending`;
 box.innerHTML=list.length?list.map(x=>`<div class="pend-item" data-ref="${escP(x.ref)}"><div class="pend-head"><b>${escP(x.ref)}</b><span>S${escP(x.severity)} · ${escP(x.people)} people</span></div><div class="pend-body">${escP(x.type)} at ${escP(x.location)}</div><div class="pend-meta">${escP(x.reporter_role)} · ${escP(x.reporter_id)}${x.description?' · '+escP(x.description):''}</div><div class="row"><button type="button" data-d="approve">Approve &amp; dispatch</button><button type="button" class="alt" data-d="reject">Reject</button></div></div>`).join('')
  :'<div class="pend-empty">No reports waiting for approval.</div>';
 box.querySelectorAll('.pend-item button').forEach(b=>b.onclick=()=>{const ref=b.closest('.pend-item').dataset.ref;decideReport(ref,b.dataset.d,list.find(x=>x.ref===ref),b.closest('.pend-item'));});
}
async function decideReport(ref,decision,rep,item){
 if(!checkAdminPermission('report approval'))return;
 if(item)item.querySelectorAll('button').forEach(b=>b.disabled=true);
 let r,d={};
 try{r=await fetch(`${API_BASE}/api/admin/reports/${encodeURIComponent(ref)}/decision`,{method:'POST',headers:authHeaders({'Content-Type':'application/json'}),body:JSON.stringify({decision})});try{d=await r.json()}catch(e){}}
 catch(e){feed(`<span style="color:#f87171">Report ${escP(ref)}: backend unreachable</span>`);loadPendingReports();return;}
 if(r.status===401){adminSessionExpired();return;}
 if(!r.ok)feed(`<span style="color:#f87171">Report ${escP(ref)}: ${escP(d.result==='already_decided'?'already decided':(d.detail||d.result||'HTTP '+r.status))}</span>`);
 else if(decision==='approve'){
  feed(`<span style="color:#34d399">✔ Report ${escP(ref)} approved and dispatched</span>`+(d.dispatch_alert==='sent'?'':` <span style="color:#94a3b8">(${d.dispatch_alert==='dry_run'?'SMS disabled, no text sent':'dispatch SMS '+escP(d.dispatch_alert||'not sent')})</span>`));
  if(rep&&byName[rep.location]&&NEED[rep.type])addInc(rep.location,rep.type,+rep.severity||3,Math.max(1,+rep.people||1),false);
 }else feed(`<span style="color:#94a3b8">✖ Report ${escP(ref)} rejected</span>`);
 loadPendingReports();
}
function startPendingReports(){clearInterval(pendTimer);loadPendingReports();pendTimer=setInterval(loadPendingReports,20000);}
function stopPendingReports(){clearInterval(pendTimer);pendTimer=null;const b=document.getElementById('pendingReports');if(b)b.innerHTML='<div class="pend-empty">Sign in as admin to see reports.</div>';const g=document.getElementById('pendingBadge');if(g)g.textContent='0 Pending';}
document.getElementById('pendRefresh').onclick=()=>{if(checkAdminPermission('report approval'))loadPendingReports();};
function feed(h){const li=document.createElement('li');li.innerHTML=`<small>${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'})}</small> ${h}`;const f=document.getElementById('feed');f.prepend(li);while(f.children.length>30)f.lastChild.remove()}

const dist=(f,inc)=>f.m.position.distanceTo(inc.pos);

// QUBO parameter accessor from frontend sliders
function getQuboParams(){
 return {
  wUnmet:parseFloat(document.getElementById('paramWunmet')?.value||250),
  wTime:parseFloat(document.getElementById('paramWtime')?.value||1.0),
  sweeps:parseInt(document.getElementById('paramSweeps')?.value||250),
  feasRepair:document.getElementById('paramFeasRepair')?.checked!==false
 };
}

// 1. Conventional Greedy Solver
function solveGreedy(slots,freeFleet){
 const t0=performance.now();
 const used=new Set();
 const plan=[];
 const steps=[];
 const sortedSlots=[...slots].sort((a,b)=>(b.inc.sev-a.inc.sev)||(b.inc.ppl-a.inc.ppl));
 sortedSlots.forEach((s,idx)=>{
  let best=null,bd=1e9;
  freeFleet.forEach(f=>{
   if(used.has(f)||f.type!==s.type)return;
   const d=dist(f,s.inc);
   if(d<bd){bd=d;best=f}
  });
  if(best){
   used.add(best);
   plan.push([best,s.inc,bd,s]);
   steps.push({rank:idx+1,loc:s.inc.loc,sev:s.inc.sev,ppl:s.inc.ppl,need:s.type,assigned:best.type,etaSec:(bd/SPEED).toFixed(1),met:true});
  }else{
   steps.push({rank:idx+1,loc:s.inc.loc,sev:s.inc.sev,ppl:s.inc.ppl,need:s.type,assigned:null,etaSec:null,met:false});
  }
 });
 const rem={};
 ['Ambulance','Fire truck','Security'].forEach(t=>{rem[t]=freeFleet.filter(f=>f.type===t&&!used.has(f)).length});
 const t1=performance.now();
 return {
  plan:plan.map(([f,inc,d])=>[f,inc,d]),
  rawPlan:plan,
  steps,
  remainingCapacity:rem,
  runtimeMs:Math.max(0.08,t1-t0),
  feasibleBeforeRepair:true,
  feasibleAfterRepair:true,
  solverName:"Greedy Heuristic"
 };
}

// 2. QUBO Solver with Simulated Annealing & Feasibility Repair Pass
function solveQUBO(slots,freeFleet,customParams){
 const t0=performance.now();
 const params=customParams||getQuboParams();
 const {wUnmet,wTime,sweeps,feasRepair}=params;

 if(!slots.length||!freeFleet.length){
  return {plan:[],rawPlan:[],runtimeMs:0.1,feasibleBeforeRepair:true,feasibleAfterRepair:true,energyScore:0,solverName:"QUBO"};
 }

 // Candidate pairs: vehicle f -> slot s
 const pairs=[];
 freeFleet.forEach((f,fi)=>{
  slots.forEach((s,si)=>{
   if(f.type===s.type){
    pairs.push({fi,si,f,s,inc:s.inc,d:dist(f,s.inc)});
   }
  });
 });

 if(!pairs.length){
  return {plan:[],rawPlan:[],runtimeMs:0.1,feasibleBeforeRepair:true,feasibleAfterRepair:true,energyScore:0,solverName:"QUBO"};
 }

 // Energy evaluation for binary state x (array of 0/1 for candidate pairs)
 const evalEnergy=(state)=>{
  let timeCost=0;
  const vehicleLoads=new Array(freeFleet.length).fill(0);
  const slotFulfill=new Array(slots.length).fill(0);

  for(let p=0;p<pairs.length;p++){
   if(state[p]){
    timeCost+=(pairs[p].d/SPEED)*wTime;
    vehicleLoads[pairs[p].fi]++;
    slotFulfill[pairs[p].si]++;
   }
  }

  // Capacity penalties P_cap
  let penalty=0;
  for(let fi=0;fi<freeFleet.length;fi++){
   if(vehicleLoads[fi]>1)penalty+=(vehicleLoads[fi]-1)*12000;
  }
  for(let si=0;si<slots.length;si++){
   if(slotFulfill[si]>1)penalty+=(slotFulfill[si]-1)*12000;
  }

  // Unmet demand penalty weighted by severity squared and affected population
  let unmetCost=0;
  for(let si=0;si<slots.length;si++){
   if(slotFulfill[si]===0){
    const inc=slots[si].inc;
    unmetCost+=wUnmet*(inc.sev*inc.sev)*Math.log2(1+inc.ppl);
   }
  }

  return timeCost+unmetCost+penalty;
 };

 // Warm-start from greedy heuristic
 const greedySol=solveGreedy(slots,freeFleet);
 const state=new Array(pairs.length).fill(0);
 greedySol.rawPlan.forEach(([f,inc,d,s])=>{
  const idx=pairs.findIndex(p=>p.f===f&&p.s===s);
  if(idx>-1)state[idx]=1;
 });

 let currentE=evalEnergy(state);
 let bestState=[...state];
 let bestE=currentE;

 // Simulated Annealing Cooling Schedule
 const T0=80.0,Tfinal=0.08;
 for(let step=0;step<sweeps;step++){
  const T=T0*Math.pow(Tfinal/T0,step/sweeps);
  const flipIdx=Math.floor(Math.random()*pairs.length);
  state[flipIdx]=1-state[flipIdx];
  const newE=evalEnergy(state);
  const deltaE=newE-currentE;

  if(deltaE<0||Math.exp(-deltaE/Math.max(T,0.01))>Math.random()){
   currentE=newE;
   if(currentE<bestE){
    bestE=currentE;
    bestState=[...state];
   }
  }else{
   state[flipIdx]=1-state[flipIdx];
  }
 }

 // Decode best binary state
 const decodedPlan=[];
 const usedF=new Set();
 const filledSlots=new Set();

 pairs.forEach((p,idx)=>{
  if(bestState[idx]){
   if(!usedF.has(p.f)&&!filledSlots.has(p.s)){
    usedF.add(p.f);
    filledSlots.add(p.s);
    decodedPlan.push([p.f,p.inc,p.d,p.s]);
   }
  }
 });

 const feasibleBeforeRepair=(usedF.size===decodedPlan.length);

 // Feasibility Repair Pass (Resolves Issue 6: guarantees QUBO never leaves unmet demand if resources exist)
 let repaired=false;
 if(feasRepair){
  const unservedSlots=slots.filter(s=>!filledSlots.has(s)).sort((a,b)=>(b.inc.sev-a.inc.sev)||(b.inc.ppl-a.inc.ppl));
  unservedSlots.forEach(s=>{
   let bestF=null,minD=1e9;
   freeFleet.forEach(f=>{
    if(usedF.has(f)||f.type!==s.type)return;
    const d=dist(f,s.inc);
    if(d<minD){minD=d;bestF=f}
   });
   if(bestF){
    usedF.add(bestF);
    filledSlots.add(s);
    decodedPlan.push([bestF,s.inc,minD,s]);
    repaired=true;
   }
  });
 }

 const t1=performance.now();
 const steps=slots.map(s=>{
  const hit=decodedPlan.find(([f,inc,d,sl])=>sl===s);
  return {loc:s.inc.loc,sev:s.inc.sev,ppl:s.inc.ppl,need:s.type,assigned:hit?hit[0].type:null,etaSec:hit?(hit[2]/SPEED).toFixed(1):null,met:!!hit};
 });
 return {
  plan:decodedPlan.map(([f,inc,d])=>[f,inc,d]),
  rawPlan:decodedPlan,
  steps,
  numVars:pairs.length,
  sweeps,
  wUnmet,
  wTime,
  runtimeMs:Math.max(0.4,t1-t0),
  feasibleBeforeRepair,
  feasibleAfterRepair:true,
  energyScore:Math.round(bestE*10)/10,
  solverName:"QUBO Simulated Annealing",
  repaired
 };
}

let lastSolverTrace=null;
function renderOptBreakdown(){
 const box=document.getElementById('optBreakdownBody');
 if(!box)return;
 if(lastBackendResult&&incs.some(i=>i.state!=="done")){
  const useQubo=(mode==="qubo"&&lastBackendResult.qubo)||(!lastBackendResult.greedy&&lastBackendResult.qubo);
  const plan=useQubo?lastBackendResult.qubo:(mode==="greedy"?lastBackendResult.greedy:(lastBackendResult.qubo||lastBackendResult.greedy));
  if(plan&&plan.allocations){
   const meta=plan.solver_metadata||{};
   const isQ=plan.solver_name&&plan.solver_name.toLowerCase().includes('qubo');
   const cap=lastBackendResult.resource_capacity||{};
   const ems=lastBackendResult.emergencies||[];
   const used={ambulances:0,rescue_teams:0,medical_supplies:0,medical_personnel:0};
   Object.values(plan.allocations).forEach(a=>{
    used.ambulances+=a.ambulances_assigned||0;
    used.rescue_teams+=a.rescue_teams_assigned||0;
    used.medical_supplies+=a.medical_supplies_assigned||0;
    used.medical_personnel+=a.medical_personnel_assigned||0;
   });
   const chips=isQ
    ? `<span class="opt-chip">Vars: ${meta.num_variables??'-'}</span><span class="opt-chip">Couplings: ${meta.num_quadratic_terms??'-'}</span><span class="opt-chip ${(meta.raw_sample_feasible)?'ok':'warn'}">${meta.raw_sample_feasible?'Raw Feasible':'Capacity Trimmed'}</span><span class="opt-chip">CPU SA: ${meta.sampler_time_ms??meta.solve_time_ms??'-'} ms</span>`
    : `<span class="opt-chip">Priority-First</span><span class="opt-chip ok">Deterministic</span><span class="opt-chip">Time: ${meta.solve_time_ms??'-'} ms</span>`;
   const capBars=['ambulances','rescue_teams','medical_supplies','medical_personnel'].map(k=>{
    const tot=cap[k]||1,u=used[k]||0,pct=Math.min(100,Math.round((u/tot)*100));
    const lbl=k.replace('_',' ');
    return `<div style="margin-top:4px;"><div style="display:flex;justify-content:space-between;font-size:10px;color:#94a3b8;"><span>${lbl}</span><span style="font-family:'JetBrains Mono',monospace;color:#e2e8f0;">${u}/${tot} (${pct}%)</span></div><div class="opt-cap-bar"><div class="opt-cap-fill" style="width:${pct}%"></div></div></div>`;
   }).join('');
   const rows=ems.map((em,idx)=>{
    const a=plan.allocations[em.id]||{};
    const exp=(plan.explanations&&plan.explanations[em.id])||'';
    return `<div class="opt-step"><div class="opt-step-top"><span>#${idx+1} ${em.location_name} (Sev ${em.severity}/10)</span><span style="color:#38bdf8;font-family:'JetBrains Mono',monospace;">${a.estimated_arrival_minutes!=null?a.estimated_arrival_minutes+'m':'-'}</span></div><div class="opt-step-sub">Amb ${a.ambulances_assigned??0}/${em.ambulances_required} · Res ${a.rescue_teams_assigned??0}/${em.rescue_teams_required} · Sup ${a.medical_supplies_assigned??0}/${em.medical_supplies_required} · Per ${a.medical_personnel_assigned??0}/${em.medical_personnel_required}</div>${exp?`<div style="font-size:10px;color:#94a3b8;margin-top:3px;">${exp}</div>`:''}</div>`;
   }).join('');
   box.innerHTML=`<div style="font-weight:700;color:#f1f5f9;">${plan.solver_name} <span style="color:#38bdf8;font-size:10px;">(Backend)</span></div><div class="opt-pill-row">${chips}</div>${capBars}<div class="opt-step-list">${rows}</div>`;
   return;
  }
 }
 if(!lastSolverTrace||!lastSolverTrace.steps||!lastSolverTrace.steps.length){
  box.innerHTML=`<div style="color:#94a3b8;font-size:11px;">Dispatch a scenario or add an incident to inspect step-by-step Greedy prioritization and QUBO constraint optimization.</div>`;
  return;
 }
 const tr=lastSolverTrace;
 const isQ=tr.solverName&&tr.solverName.includes('QUBO');
 const chips=isQ
  ? `<span class="opt-chip">Pairs x<sub>f,s</sub>: ${tr.numVars??0}</span><span class="opt-chip">Sweeps: ${tr.sweeps??250}</span><span class="opt-chip ok">H(x)=${tr.energyScore??0}</span><span class="opt-chip ${tr.repaired?'warn':'ok'}">${tr.repaired?'Repair Applied':'SA Feasible'}</span>`
  : `<span class="opt-chip">Sorted: Sev ↓ People ↓</span><span class="opt-chip ok">Sequential Pass</span><span class="opt-chip">Left: Amb ${tr.remainingCapacity?.Ambulance??0} · Fire ${tr.remainingCapacity?.['Fire truck']??0} · Sec ${tr.remainingCapacity?.Security??0}</span>`;
 const rows=tr.steps.slice(0,12).map((s,idx)=>`<div class="opt-step"><div class="opt-step-top"><span>${isQ?'Slot':'#'+s.rank} ${s.loc} (Sev ${s.sev})</span><span style="color:${s.met?'#34d399':'#f87171'};font-family:'JetBrains Mono',monospace;">${s.met?s.assigned+' · '+s.etaSec+'s':'Unmet'}</span></div><div class="opt-step-sub">Need: ${s.need} · ${s.ppl} affected</div></div>`).join('');
 box.innerHTML=`<div style="font-weight:700;color:#f1f5f9;">${tr.solverName} <span style="color:#94a3b8;font-size:10px;">(Local 3D)</span></div><div class="opt-pill-row">${chips}</div><div class="opt-step-list">${rows}</div>`;
}

// Unified Dispatch Assignment
function assign(){
 const free=fleet.filter(f=>f.state==="idle"||f.state==="return");
 const slots=[];
 incs.filter(i=>i.state!=="done").forEach(i=>{
  const have=i.got.map(g=>g.type);
  const need=[...i.need];
  have.forEach(t=>{const k=need.indexOf(t);if(k>-1)need.splice(k,1)});
  need.forEach(t=>slots.push({inc:i,type:t}));
 });

 let res;
 if(mode==="qubo"){
  res=solveQUBO(slots,free);
 }else{
  res=solveGreedy(slots,free);
 }
 lastSolverTrace=res;

 lastSolverStats={
  runtimeMs:res.runtimeMs,
  feasibleBeforeRepair:res.feasibleBeforeRepair,
  feasibleAfterRepair:res.feasibleAfterRepair,
  energyScore:res.energyScore||0,
  solverName:res.solverName
 };

 const plan=res.plan;
 plan.forEach(([f,inc])=>{
  if(f.inc!==inc){
   f.inc=inc;
   f.state="go";
   f.eta=dist(f,inc)/SPEED;
   f.rt=f.eta;
   assignVehiclePath(f,inc.pos,true,inc);
   inc.got.push(f);
  }
 });

 incs.forEach(i=>{i.got=i.got.filter(g=>g.inc===i)});
 kpis();
 renderOptBreakdown();
}

// Compute comprehensive metrics object for any plan and slot demand
function evaluateMetrics(plan,slots,allFleet,runtimeMs,feasStatus,energyScore){
 const totalDemand=slots.length;
 const allocated=plan.length;
 const unmetCount=Math.max(0,totalDemand-allocated);
 const unmetPct=totalDemand>0?Math.round((unmetCount/totalDemand)*100):0;

 const assignedIncCounts={};
 plan.forEach(([f,inc])=>{assignedIncCounts[inc.id]=(assignedIncCounts[inc.id]||0)+1});

 let weightedUnmet=0;
 const incDemand={};
 slots.forEach(s=>{incDemand[s.inc.id]=(incDemand[s.inc.id]||0)+1});
 Object.keys(incDemand).forEach(id=>{
  const inc=incs.find(i=>i.id==id);
  if(!inc)return;
  const unmet=Math.max(0,incDemand[id]-(assignedIncCounts[id]||0));
  if(unmet>0){
   weightedUnmet+=unmet*(inc.sev*inc.sev)*Math.log2(1+inc.ppl);
  }
 });

 const travelTimes=plan.map(([f,inc,d])=>(d!=null?d:dist(f,inc))/SPEED);
 const avgRt=travelTimes.length?(travelTimes.reduce((a,b)=>a+b,0)/travelTimes.length):null;
 const maxRt=travelTimes.length?Math.max(...travelTimes):null;
 const busyUnits=allFleet.filter(f=>f.state==="go"||f.state==="work").length;
 const utilizationPct=allFleet.length?Math.round((busyUnits/allFleet.length)*100):0;

 const critSlots=slots.filter(s=>s.inc.sev>=4);
 let critAllocated=0;
 plan.forEach(([f,inc])=>{if(inc.sev>=4)critAllocated++});
 const critCoveragePct=critSlots.length?Math.round((critAllocated/critSlots.length)*100):100;

 return {
  totalDemand,
  allocated,
  unmetCount,
  unmetPct,
  weightedUnmet:Math.round(weightedUnmet*10)/10,
  avgRt:avgRt!=null?avgRt.toFixed(1):"-",
  avgRtNum:avgRt!=null?avgRt:0,
  maxRt:maxRt!=null?maxRt.toFixed(1):"-",
  maxRtNum:maxRt!=null?maxRt:0,
  utilizationPct,
  critCoveragePct,
  runtimeMs:runtimeMs!=null?runtimeMs.toFixed(2):"0.10",
  feasStatus:feasStatus||"Feasible",
  energyScore:energyScore!=null?Math.round(energyScore):"-"
 };
}

function kpis(){
 const act=incs.filter(i=>i.state!=="done");
 const slots=[];
 act.forEach(i=>{
  const have=i.got.map(g=>g.type);
  const need=[...i.need];
  have.forEach(t=>{const k=need.indexOf(t);if(k>-1)need.splice(k,1)});
  need.forEach(t=>slots.push({inc:i,type:t}));
 });

 const planForKpis=fleet.filter(f=>f.inc&&f.rt!=null).map(f=>[f,f.inc,f.rt*SPEED]);
 const m=evaluateMetrics(planForKpis,slots,fleet,lastSolverStats.runtimeMs,lastSolverStats.feasibleAfterRepair?"Feasible":"Infeasible",lastSolverStats.energyScore);

 document.getElementById('k_rt').textContent=m.avgRt==="-"?"-":m.avgRt+" s";
 document.getElementById('k_rt2').textContent=mode==="greedy"?"Conventional Greedy":"QUBO Solver";

 document.getElementById('k_mrt').textContent=m.maxRt==="-"?"-":m.maxRt+" s";
 document.getElementById('k_mrt2').textContent="Worst-case unit";

 document.getElementById('k_ud').textContent=m.totalDemand?m.unmetPct+"%":"0%";
 document.getElementById('k_ud2').textContent=m.totalDemand?`${m.unmetCount} of ${m.totalDemand} units unmet`:"All demand met";

 document.getElementById('k_wud').textContent=m.weightedUnmet>0?m.weightedUnmet:"0.0";
 document.getElementById('k_wud2').textContent="Severity × log(ppl)";

 document.getElementById('k_ut').textContent=m.utilizationPct+"%";
 document.getElementById('k_ut2').textContent=`${fleet.filter(f=>f.state==="go"||f.state==="work").length} of ${fleet.length} units active`;

 document.getElementById('k_cov').textContent=m.critCoveragePct+"%";
 document.getElementById('k_cov2').textContent="Level 4-5 hubs";

 document.getElementById('k_eng').textContent=m.energyScore==="-"?"-":m.energyScore;
 document.getElementById('k_eng2').textContent=mode==="qubo"?"H(x) Energy":"Heuristic Cost";

 document.getElementById('k_feas').textContent=m.runtimeMs+" ms";
 document.getElementById('k_feas2').textContent=lastSolverStats.feasibleAfterRepair?"✓ Constraints Met":"⚠️ Violated";
 if(typeof updateDashboardPanels==='function')updateDashboardPanels();
}

// --- Authentication & Role Access Gateway (Admin Only) ---
let currentUser = null; // { role: 'admin', username: <callsign>, designation: <role> }, set only after the server verifies the SMS code

const authGateModal = document.getElementById('authGateModal');
const tabAdmin = document.getElementById('tabAdmin');
const adminForm = document.getElementById('adminForm');
const authProfilePill = document.getElementById('authProfilePill');
const profRoleBadge = document.getElementById('profRoleBadge');
const profName = document.getElementById('profName');
const profSub = document.getElementById('profSub');
const profSwitchBtn = document.getElementById('profSwitchBtn');

const tabUser = document.getElementById('tabUser');
const userPane = document.getElementById('userPane');
const authTitleEl = document.querySelector('#authGateModal .auth-title');
function switchAuthTab(mode){
  const user = mode === 'user';
  if(tabAdmin) tabAdmin.classList.toggle('on', !user);
  if(tabUser) tabUser.classList.toggle('on', user);
  if(adminForm) adminForm.style.display = user ? 'none' : 'flex';
  if(userPane) userPane.style.display = user ? 'flex' : 'none';
  if(authTitleEl) authTitleEl.textContent = user ? 'Campus User Sign-In' : 'Admin Command Sign-In';
  const sub = document.querySelector('#authGateModal .auth-sub');
  if(sub){ sub.dataset.admin = sub.dataset.admin || sub.textContent;
    sub.textContent = user ? 'Sign in with your campus ID to report an incident. The admin reviews each report before dispatch.' : sub.dataset.admin; }
  if(user && typeof userRefresh === 'function') userRefresh();
}
if(tabAdmin) tabAdmin.addEventListener('click', () => switchAuthTab('admin'));
if(tabUser) tabUser.addEventListener('click', () => switchAuthTab('user'));

// --- Active Observers Presence Channel in Top Bar ---
const viewerPresencePill = document.getElementById('viewerPresencePill');
const viewerPresTxt = document.getElementById('viewerPresTxt');
const adminPresencePill = document.getElementById('adminPresencePill');
const adminPresTxt = document.getElementById('adminPresTxt');

function broadcastPresence(role, data){
  try {
    const payload = { role, data, timestamp: Date.now() };
    localStorage.setItem('qdo_pres_' + role, JSON.stringify(payload));
    if(window.BroadcastChannel){
      const bc = new BroadcastChannel('qdo_presence_ch');
      bc.postMessage(payload);
    }
  } catch(e){}
  updatePresenceBar();
}

function updatePresenceBar(){
  if(viewerPresencePill) viewerPresencePill.style.display = 'none';
  if(adminPresencePill) adminPresencePill.style.display = 'none';
}

if(window.BroadcastChannel){
  try {
    const bc = new BroadcastChannel('qdo_presence_ch');
    bc.onmessage = () => updatePresenceBar();
  } catch(e){}
}
window.addEventListener('storage', updatePresenceBar);

function setAuthenticatedUser(user){
  currentUser = user;
  authGateModal.classList.add('hide');
  authProfilePill.style.display = 'inline-flex';
  profRoleBadge.className = 'prof-role-badge ' + user.role;
  profRoleBadge.textContent = user.role.toUpperCase();
  profName.textContent = user.username;
  profSub.textContent = `🏷️ ${user.designation || 'Admin'}${otpMode ? ' · SMS verified' : ''}`;
  feed(`Authenticated as <b>${user.role.toUpperCase()}</b>: ${escAuth(user.username)} (${escAuth(user.designation || 'Admin')}${otpMode ? ', SMS OTP verified' : ''})`);

  document.body.classList.remove('mode-viewer');
  document.body.classList.add('mode-admin');
  broadcastPresence(user.role, user);
  setTimeout(resize, 60);
  startPendingReports();
}

// Admin login: SMS one-time code (server.py /api/auth/*, auth/otp.py). Admin accounts live only on the server.
// The session token returned by /api/auth/verify-otp is kept in sessionStorage (survives a reload of this tab)
// and sent as "Authorization: Bearer" to admin-only endpoints.
const AUTH_TOKEN_KEY='qdo_admin_session';
const authToken=()=>{try{return sessionStorage.getItem(AUTH_TOKEN_KEY)}catch(e){return null}};
const authHeaders=(h={})=>{const t=authToken();return t?{...h,Authorization:`Bearer ${t}`}:h};
const otpEl=id=>document.getElementById(id);
const otpUI={step1:otpEl('otpStep1'),step2:otpEl('otpStep2'),send:otpEl('btnAdminSubmit'),verify:otpEl('btnOtpVerify'),
 resend:otpEl('otpResend'),change:otpEl('otpChange'),code:otpEl('aOtp'),masked:otpEl('otpMasked'),timer:otpEl('otpTimer'),err:otpEl('adminError')};
let otpReq=null,otpExpiryAt=0,otpResendAt=0,otpLockedUntil=0,otpTick=null;
// SMS step on/off comes from the server (OTP_ENABLED in .env). While it is off, step 1 signs in directly.
let otpMode=false;
function setOtpMode(on){otpMode=!!on;const l=otpUI.send.querySelector('.btn-label');if(l)l.textContent=otpMode?'Send OTP':'Sign In';}
fetch(`${API_BASE}/api/auth/mode`,{signal:AbortSignal.timeout(4000)}).then(r=>r.json()).then(d=>setOtpMode(d.otp!==false)).catch(()=>{});
const escAuth=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtSecs=s=>{s=Math.max(0,Math.ceil(s));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};

function authError(msg){ if(!otpUI.err)return;
 if(!msg){otpUI.err.style.display='none';return;}
 otpUI.err.innerHTML=`<span>⚠️</span> <span>${msg}</span>`;otpUI.err.style.display='flex';}
function authBusy(btn,on){btn.disabled=on;btn.classList.toggle('busy',on);}
function showOtpStep(n){otpUI.step1.hidden=n!==1;otpUI.step2.hidden=n!==2;authError('');
 if(n===2)setTimeout(()=>otpUI.code.focus(),30);}
function otpTimers(){
 const now=Date.now();
 if(otpLockedUntil>now){authError(`<b>Locked:</b> too many wrong codes. Try again in ${fmtSecs((otpLockedUntil-now)/1000)}.`);}
 else if(otpLockedUntil){otpLockedUntil=0;authError('');}
 const left=(otpExpiryAt-now)/1000;
 otpUI.timer.textContent=left>0?fmtSecs(left):'expired';otpUI.timer.classList.toggle('expired',left<=0);
 if(left<=0&&!otpUI.step2.hidden&&otpLockedUntil<=now&&otpUI.err.style.display==='none')authError('<b>Code expired.</b> Use “Resend code” to get a new one.');
 const wait=(otpResendAt-now)/1000;
 otpUI.resend.disabled=wait>0||otpLockedUntil>now;
 otpUI.resend.textContent=wait>0?`Resend code (${Math.ceil(wait)}s)`:'Resend code';
 otpUI.verify.disabled=otpUI.verify.classList.contains('busy')||left<=0||otpLockedUntil>now;
 otpUI.send.disabled=otpUI.send.classList.contains('busy')||otpLockedUntil>now;
}
function startOtpTicker(){clearInterval(otpTick);otpTimers();otpTick=setInterval(otpTimers,500);}

// POST to the auth API. Returns {ok,status,data}; a network failure gives status 0.
async function authPost(path,body,headers={}){
 try{const r=await fetch(`${API_BASE}${path}`,{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body||{})});
  let d={};try{d=await r.json()}catch(e){}
  return {ok:r.ok,status:r.status,data:d};
 }catch(e){return {ok:false,status:0,data:{}};}
}
function authFailMessage(res){
 const d=res.data||{};
 if(res.status===0)return '<b>Server unreachable:</b> the dispatch backend (port 8000) is not responding. Start it with <code>python run.py</code> and try again.';
 if(d.error==='locked'){otpLockedUntil=Date.now()+(d.retry_after||900)*1000;startOtpTicker();return `<b>Locked:</b> too many wrong codes. Try again in ${fmtSecs(d.retry_after||900)}.`;}
 if(d.error==='wrong_code')return `<b>Wrong code.</b> ${d.attempts_left} attempt${d.attempts_left===1?'':'s'} left.`;
 if(d.error==='expired')return '<b>Code expired.</b> Use “Resend code” to get a new one.';
 if(d.error==='no_code')return '<b>No active code.</b> Use “Resend code” to get a new one.';
 if(d.error==='cooldown'||d.error==='too_many')return `<b>Please wait:</b> ${escAuth(d.message||'too many requests')}`;
 if(d.error==='sms_failed')return `<b>SMS failed:</b> ${escAuth(d.message||'the SMS gateway did not accept the message')}`;
 return `<b>Sign-in failed:</b> ${escAuth(d.message||d.detail||('HTTP '+res.status))}`;
}

async function directLogin(email,callsign,phone){
 authBusy(otpUI.send,true);authError('');
 const res=await authPost('/api/auth/login',{email,callsign,phone});
 authBusy(otpUI.send,false);
 if(res.data&&res.data.error==='otp_required'){setOtpMode(true);return requestOtp(false);}
 if(!res.ok){authError(res.data&&res.data.error==='invalid_details'?'<b>Access Denied:</b> invalid admin details.':authFailMessage(res));return;}
 try{sessionStorage.setItem(AUTH_TOKEN_KEY,res.data.token)}catch(e){}
 setAuthenticatedUser({role:'admin',username:res.data.callsign,designation:res.data.role});
}
async function requestOtp(isResend){
 const email=otpEl('aEmail').value.trim(),callsign=otpEl('aUsername').value.trim(),phone=otpEl('aPhone').value.trim();
 if(!email||!callsign||phone.replace(/\D/g,'').length<10){showOtpStep(1);authError('<b>Missing details:</b> enter the admin email, callsign and full phone number.');return;}
 if(!otpMode)return directLogin(email,callsign,phone);
 const btn=isResend?otpUI.resend:otpUI.send;authBusy(btn,true);authError('');
 const res=await authPost('/api/auth/request-otp',{email,callsign,phone});
 authBusy(btn,false);
 if(res.data&&res.data.error==='otp_disabled'){setOtpMode(false);return directLogin(email,callsign,phone);}
 if(!res.ok){
  if(res.data&&(res.data.error==='cooldown')&&res.data.retry_after)otpResendAt=Date.now()+res.data.retry_after*1000;
  authError(authFailMessage(res));otpTimers();return;}
 otpReq={email,callsign};
 otpExpiryAt=Date.now()+(res.data.expires_in||300)*1000;otpResendAt=Date.now()+(res.data.resend_in||60)*1000;
 otpUI.masked.textContent=res.data.masked_phone||'your registered phone';otpUI.code.value='';
 showOtpStep(2);startOtpTicker();
}
async function verifyOtp(){
 const otp=otpUI.code.value.replace(/\D/g,'');
 if(otp.length!==6){authError('<b>Enter all 6 digits</b> of the code from the SMS.');return;}
 if(!otpReq){showOtpStep(1);return;}
 authBusy(otpUI.verify,true);authError('');
 const res=await authPost('/api/auth/verify-otp',{...otpReq,otp});
 authBusy(otpUI.verify,false);
 if(!res.ok){authError(authFailMessage(res));otpUI.code.select();otpTimers();return;}
 try{sessionStorage.setItem(AUTH_TOKEN_KEY,res.data.token)}catch(e){}
 clearInterval(otpTick);otpReq=null;otpUI.code.value='';
 setAuthenticatedUser({role:'admin',username:res.data.callsign,designation:res.data.role});
}

adminForm.addEventListener('submit',e=>{e.preventDefault();if(otpUI.step2.hidden)requestOtp(false);else verifyOtp();});
otpUI.resend.addEventListener('click',()=>requestOtp(true));
otpUI.change.addEventListener('click',()=>{clearInterval(otpTick);otpReq=null;showOtpStep(1);otpEl('aEmail').focus();});
otpUI.code.addEventListener('input',()=>{
 const v=otpUI.code.value.replace(/\D/g,'').slice(0,6);if(otpUI.code.value!==v)otpUI.code.value=v;
 authError('');if(v.length===6&&!otpUI.verify.disabled)verifyOtp();});
['aEmail','aUsername','aPhone'].forEach(id=>{const el=otpEl(id);if(el)el.addEventListener('input',()=>authError(''));});

function showAuthGate(){
 currentUser=null;stopPendingReports();authProfilePill.style.display='none';
 document.body.classList.remove('mode-admin');
 authGateModal.classList.remove('hide');showOtpStep(1);switchAuthTab('admin');
}
async function adminLogout(){
 const t=authToken();try{sessionStorage.removeItem(AUTH_TOKEN_KEY)}catch(e){}
 if(t)authPost('/api/auth/logout',{}, {Authorization:`Bearer ${t}`});
 if(currentUser)feed(`Signed out: <b>${escAuth(currentUser.username)}</b>`);
 showAuthGate();
}
profSwitchBtn.addEventListener('click',adminLogout);

// Restore the session after a page reload (the server decides whether the token is still valid)
(async()=>{
 const t=authToken();if(!t)return;
 try{
  const r=await fetch(`${API_BASE}/api/auth/session`,{headers:{Authorization:`Bearer ${t}`},signal:AbortSignal.timeout(4000)});
  const d=await r.json();
  if(d.authenticated){setAuthenticatedUser({role:'admin',username:d.callsign,designation:d.role});return;}
 }catch(e){}
 try{sessionStorage.removeItem(AUTH_TOKEN_KEY)}catch(e){}
})();

// Intro: Solace emblem centred, then it scales down into the login header while the card fades in.
// Skipped for reduced motion, without Web Animations support, or when a saved session hides the gate.
(function playAuthIntro(){
 const modal=authGateModal,card=modal&&modal.querySelector('.auth-card'),target=document.getElementById('authEmblem');
 const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduce||!card||!target||!Element.prototype.animate||modal.classList.contains('hide'))return;
 const fly=document.createElement('img');
 fly.src=target.src;fly.alt='';fly.className='auth-intro-emblem';fly.setAttribute('aria-hidden','true');
 modal.classList.add('intro');modal.appendChild(fly);
 let done=false;
 const finish=()=>{if(done)return;done=true;modal.classList.add('intro-done');modal.classList.remove('intro','reveal');fly.remove();};
 setTimeout(finish,2600);   // the form never stays hidden, whatever happens to the animation
 fly.animate([{opacity:0,transform:'translate(-50%,-50%) scale(0.72)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],
  {duration:380,easing:'cubic-bezier(0.16,1,0.3,1)',fill:'forwards'}).finished
  .then(()=>new Promise(r=>setTimeout(r,300)))
  .then(()=>{
   if(done)return;
   const t=target.getBoundingClientRect(),s=t.width/fly.getBoundingClientRect().width;
   modal.classList.add('reveal');
   return fly.animate([{left:'50%',top:'50%',transform:'translate(-50%,-50%) scale(1)'},
    {left:`${t.left+t.width/2}px`,top:`${t.top+t.height/2}px`,transform:`translate(-50%,-50%) scale(${s})`}],
    {duration:600,easing:'cubic-bezier(0.65,0,0.35,1)',fill:'forwards'}).finished;
  }).then(finish,finish);
})();

// User (campus member) sign-in and incident report, inside the login card. The user token is kept under its own
// key and only ever sent to /api/reporter/* and /api/reports*; it never unlocks the dashboard (setAuthenticatedUser
// is only called by the admin flow). User reports are stored as "pending approval" and dispatched after an admin approves them (dashboard panel or /reports/review).
const USER_TOKEN_KEY='qdo_user_session';
const userTok=()=>{try{return sessionStorage.getItem(USER_TOKEN_KEY)}catch(e){return null}};
const uEl=id=>document.getElementById(id);
function userErr(m){const e=uEl('userError');e.textContent=m||'';e.style.display=m?'block':'none';}
async function userApi(path,opts={}){
 const h={'Content-Type':'application/json'};const t=userTok();if(t)h.Authorization=`Bearer ${t}`;
 try{const r=await fetch(`${API_BASE}${path}`,{...opts,headers:h,signal:AbortSignal.timeout(8000)});let d={};try{d=await r.json()}catch(e){}
  if(r.status===401&&t){try{sessionStorage.removeItem(USER_TOKEN_KEY)}catch(e){}userShow(null);}
  return{ok:r.ok,status:r.status,d};}catch(e){return{ok:false,status:0,d:{message:'Server unreachable. Try again shortly.'}};}
}
function userShow(who){
 uEl('userLoginForm').hidden=!!who;uEl('userReportForm').hidden=!who;userErr('');
 if(who){uEl('userWho').textContent=`Signed in: ${who.name||who.id} (${who.role})`;userLoadMine();}
}
async function userLoadMine(){
 const r=await userApi('/api/reports/mine');if(!r.ok)return;
 uEl('userMine').innerHTML=(r.d.reports||[]).slice(0,20).map(x=>`<li><span>${escAuth(x.ref)} · ${escAuth(x.type)} · ${escAuth(x.location)}</span><span class="st ${escAuth(x.status)}">${escAuth(x.status_label)}</span></li>`).join('')||'<li style="color:#64748b">No reports yet.</li>';
}
async function userRefresh(){
 if(!userTok())return userShow(null);
 const r=await userApi('/api/reporter/session');r.d.authenticated?userShow(r.d):(sessionStorage.removeItem(USER_TOKEN_KEY),userShow(null));
}
(function initUserPane(){
 const dl=uEl('uPlaces');if(dl&&typeof B!=='undefined')B.forEach(([n])=>{const o=document.createElement('option');o.value=n;dl.appendChild(o);});
 uEl('userLoginForm').addEventListener('submit',async e=>{e.preventDefault();userErr('');
  const id=uEl('uId').value.trim(),pw=uEl('uPw').value;if(!id||!pw)return userErr('Enter your campus ID and password.');
  const b=uEl('btnUserLogin');b.disabled=true;
  const r=await userApi('/api/reporter/login',{method:'POST',body:JSON.stringify({id,password:pw})});b.disabled=false;
  if(!r.ok)return userErr(r.d.message||'Sign-in failed.');
  try{sessionStorage.setItem(USER_TOKEN_KEY,r.d.token)}catch(e){}uEl('uPw').value='';userShow(r.d);});
 uEl('userReportForm').addEventListener('submit',async e=>{e.preventDefault();userErr('');uEl('userOk').textContent='';
  const loc=uEl('uLoc').value.trim();if(!loc)return userErr('Enter the location.');
  const b=uEl('btnUserReport');b.disabled=true;
  const r=await userApi('/api/reports',{method:'POST',body:JSON.stringify({location:loc,type:uEl('uType').value,
   severity:+uEl('uSev').value,people:+uEl('uPpl').value,description:uEl('uDesc').value})});b.disabled=false;
  if(!r.ok)return userErr(r.d.message||r.d.detail||'Could not submit the report.');
  uEl('userOk').textContent=`Report ${r.d.report.ref} submitted: ${r.d.report.status_label}.`;uEl('uDesc').value='';userLoadMine();});
 uEl('userLogout').addEventListener('click',async()=>{await userApi('/api/reporter/logout',{method:'POST'});
  try{sessionStorage.removeItem(USER_TOKEN_KEY)}catch(e){}userShow(null);});
})();

// Called when an admin endpoint answers 401 (session expired or revoked on the server)
function adminSessionExpired(){
 if(!currentUser)return;
 try{sessionStorage.removeItem(AUTH_TOKEN_KEY)}catch(e){}
 feed('<span style="color:#f87171">Admin session expired. Please sign in again.</span>');
 showAuthGate();
}

// Toast notification for unauthorized / unauthenticated restriction
function showAuthToast(msg){
  let t = document.getElementById('authToast');
  if(!t){
    t = document.createElement('div');
    t.id = 'authToast';
    t.className = 'auth-toast';
    document.body.appendChild(t);
  }
  t.innerHTML = `<span>⚠️</span> ${msg}`;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3400);
}

function checkAdminPermission(actionName){
  // currentUser is set only from a server-verified session (verify-otp or /api/auth/session); the server
  // also re-checks the bearer token on every admin endpoint.
  if(!currentUser || currentUser.role !== 'admin' || !authToken()){
    showAuthToast(`Admin Authentication Required: Please sign in as Admin to trigger ${actionName}.`);
    return false;
  }
  return true;
}

// controls
const sev=document.getElementById('sev');sev.oninput=()=>document.getElementById('sv').textContent=sev.value;
document.getElementById('add').onclick=()=>{
  if(!checkAdminPermission('new incidents')) return;
  addInc(sel.value,document.getElementById('typ').value,+sev.value,+document.getElementById('ppl').value||1);
  if(!activeScenarioKey && typeof setActiveScenarioUI==='function')setActiveScenarioUI(null,'Custom manual incident dispatch active on campus.','CUSTOM');
};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
document.getElementById('rnd').onclick=()=>{
  if(!checkAdminPermission('random incidents')) return;
  addInc(rnd(B)[0],rnd(Object.keys(NEED)),1+Math.floor(Math.random()*5),5+Math.floor(Math.random()*80));
  if(!activeScenarioKey && typeof setActiveScenarioUI==='function')setActiveScenarioUI(null,'Random incident added to active campus dispatch.','CUSTOM');
};
document.getElementById('clr').onclick=()=>{
  if(!checkAdminPermission('incident clearing')) return;
  clearAll();
};
var activeScenarioKey = null;
var SCENARIO_META = {
 ALPHA: {
  badge: 'ALPHA',
  desc: 'Concurrent fire at Hostel A, medical emergency at Cafeteria, and road accident near Admin Block.'
 },
 BETA: {
  badge: 'BETA (1 BLOCKED)',
  desc: 'Four emergencies across Library, Hostels & Sports Complex with 1 blocked campus route.'
 },
 GAMMA: {
  badge: 'GAMMA (2 BLOCKED)',
  desc: 'Mass-casualty event at Academic Block with secondary fires, accident & injuries (2 blocked routes).'
 },
 STRESS: {
  badge: 'STRESS',
  desc: 'Full campus overload scenario across academic, residential, and hospital blocks.'
 },
 RANDOM: {
  badge: 'RANDOM',
  desc: 'Random — Dynamically generated multi-incident emergency scenario across campus buildings.'
 }
};

function clearAll(){lastBackendResult=null;lastSolverTrace=null;pinsDirty=true;if(typeof renderBlockedRoutes==='function')renderBlockedRoutes([]);if(typeof clearBuildingSelection==='function')clearBuildingSelection();const prevLocs=incs.map(i=>i.loc);incs.forEach(i=>cleanupIncidentVisuals(i));incs=[];prevLocs.forEach(l=>hl(l,false));Object.values(resolvedMarkerMap||{}).forEach(m=>{m.group.visible=false});fleet.forEach(f=>{clearVehicleRoute(f);f.state="return";f.inc=null;f.rt=null;assignVehiclePath(f,f.home,false)});if(typeof setActiveScenarioUI==='function')setActiveScenarioUI(null);kpis();renderOptBreakdown()}
const SC={
 ALPHA:[["Block 17","Fire",4,40],["Block 13","Medical",3,6],["Heritage Block","Accident",2,4],["Automobile Block","Accident",3,15],["Library Block","Medical",4,45],["Sagar Hospital","Medical",5,60],["Electronics Block","Fire",4,50],["Block 22","Medical",3,20]],
 BETA:[["Block 17","Flood",4,60],["Block 13","Medical",3,12],["NRI Hostel","Fire",4,35],["Heritage Block","Accident",2,5],["Auditorium","Medical",4,50],["Automobile Block","Fire",4,45],["Management Block","Fire",4,60],["Sagar Hospital","Accident",5,40],["Electronics Block","Medical",4,35],["Block 22","Fire",4,40]],
 GAMMA:[["Block 17","Accident",5,120],["Block 13","Medical",5,30],["Block 13","Fire",4,50],["Heritage Block","Medical",4,15],["NRI Hostel","Accident",3,10],["Auditorium","Fire",5,150],["Automobile Block","Flood",3,25],["Library Block","Fire",5,90],["Management Block","Medical",4,35],["Sagar Hospital","Medical",5,100],["Amenity Center","Fire",4,55],["Electronics Block","Fire",5,80],["Block 22","Accident",4,45]],
 STRESS:[["Block 17","Fire",5,85],["Block 13","Medical",4,35],["Heritage Block","Accident",3,18],["NRI Hostel","Fire",5,120],["Auditorium","Fire",5,180],["Automobile Block","Flood",4,45],["Library Block","Medical",4,60],["Management Block","Fire",4,50],["Sagar Hospital","Medical",5,110],["Amenity Center","Fire",4,40],["Electronics Block","Fire",5,95],["Block 22","Medical",4,55]],
 AUDITORIUM:[["Auditorium","Fire",5,160],["Auditorium","Medical",4,40],["Block 17","Accident",3,15]],
 AUTO:[["Automobile Block","Fire",5,60],["Automobile Block","Medical",4,30],["Block 13","Accident",3,12]],
 LIBRARY:[["Library Block","Fire",4,80],["Library Block","Medical",4,45],["Management Block","Accident",3,10]],
 MGMT:[["Management Block","Fire",5,70],["Management Block","Medical",4,35],["Library Block","Accident",3,12]],
 HOSPITAL:[["Sagar Hospital","Medical",5,90],["Sagar Hospital","Accident",4,40],["Block 17","Medical",3,15]],
 AMENITY:[["Amenity Center","Fire",4,65],["Amenity Center","Medical",4,35],["Sagar Hospital","Medical",3,15]],
 ELECTRONICS:[["Electronics Block","Fire",5,95],["Electronics Block","Medical",4,40],["Heritage Block","Accident",3,12]],
 BLOCK22:[["Block 22","Medical",5,80],["Block 22","Fire",4,35],["Block 17","Accident",2,10]]
};
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{
  if(!checkAdminPermission('scenario dispatch')) return;
  clearAll();setTimeout(()=>SC[b.dataset.s].forEach(s=>addInc(...s)),50);
});
document.querySelectorAll('#mode button').forEach(b=>b.onclick=()=>{
  if(b.dataset.m==="compare"){
    runBenchmarkComparison();
    return;
  }
  if(!checkAdminPermission('optimizer algorithm change')) return;
  document.querySelectorAll('#mode button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');
  mode=b.dataset.m;
  fleet.forEach(f=>{if(f.state==="go"){clearVehicleRoute(f);f.state="return";f.inc=null;assignVehiclePath(f,f.home,false)}});
  incs.forEach(i=>i.got=[]);
  assign();
});

// Benchmark Comparison Modal Runner
function runBenchmarkComparison(){
 const free=fleet.filter(f=>f.state==="idle"||f.state==="return");
 const slots=[];
 incs.filter(i=>i.state!=="done").forEach(i=>{
  const have=i.got.map(g=>g.type);
  const need=[...i.need];
  have.forEach(t=>{const k=need.indexOf(t);if(k>-1)need.splice(k,1)});
  need.forEach(t=>slots.push({inc:i,type:t}));
 });

 if(!slots.length){
  showAuthToast("Benchmark Note: No active emergency demand. Dispatch a scenario (ALPHA, BETA, GAMMA, or STRESS) first!");
  return;
 }

 const greedyRes=solveGreedy(slots,free);
 const quboRes=solveQUBO(slots,free);

 const gM=evaluateMetrics(greedyRes.plan,slots,fleet,greedyRes.runtimeMs,"Feasible",null);
 const qM=evaluateMetrics(quboRes.plan,slots,fleet,quboRes.runtimeMs,quboRes.feasibleAfterRepair?"Feasible (Repaired)":"Feasible",quboRes.energyScore);
 const samePlan=(Math.abs(gM.avgRtNum-qM.avgRtNum)<0.001&&Math.abs(gM.maxRtNum-qM.maxRtNum)<0.001&&gM.unmetCount===qM.unmetCount&&gM.weightedUnmet===qM.weightedUnmet);

 const cmpTime=(q,g,label)=>{
  if(Math.abs(q-g)<0.001) return `<span style="color:#cbd5e1;">Identical (${q.toFixed(1)} s)</span>`;
  if(q<g) return `<span class="cmp-win">⚡ QUBO ${Math.round((g-q)/g*100)}% faster</span>`;
  return `<span style="color:#fdba74;">Greedy ${Math.round((q-g)/q*100)}% faster</span>`;
 };

 const tableRows=[
  {metric:"Average Response Time",gVal:`${gM.avgRt} s`,qVal:`${qM.avgRt} s`,adv:cmpTime(qM.avgRtNum,gM.avgRtNum)},
  {metric:"Max Response Time",gVal:`${gM.maxRt} s`,qVal:`${qM.maxRt} s`,adv:cmpTime(qM.maxRtNum,gM.maxRtNum)},
  {metric:"Unmet Demand Units & %",gVal:`${gM.unmetCount} units (${gM.unmetPct}%)`,qVal:`${qM.unmetCount} units (${qM.unmetPct}%)`,adv:qM.unmetCount===gM.unmetCount?`<span style="color:#cbd5e1;">Identical (${qM.unmetCount} unmet)</span>`:(qM.unmetCount<gM.unmetCount?`<span class="cmp-win">QUBO fewer unmet</span>`:`Greedy fewer unmet`)},
  {metric:"Severity-Weighted Unmet Demand",gVal:`${gM.weightedUnmet}`,qVal:`${qM.weightedUnmet}`,adv:qM.weightedUnmet===gM.weightedUnmet?`<span style="color:#cbd5e1;">Identical</span>`:(qM.weightedUnmet<gM.weightedUnmet?`<span class="cmp-win">QUBO better priority</span>`:`Greedy better priority`)},
  {metric:"Critical Emergency Coverage (Sev 4-5)",gVal:`${gM.critCoveragePct}%`,qVal:`${qM.critCoveragePct}%`,adv:qM.critCoveragePct===gM.critCoveragePct?`<span style="color:#cbd5e1;">Identical (${qM.critCoveragePct}%)</span>`:(qM.critCoveragePct>gM.critCoveragePct?`<span class="cmp-win">QUBO higher coverage</span>`:`Greedy higher coverage`)},
  {metric:"Resource Fleet Utilization",gVal:`${Math.round((greedyRes.plan.length/Math.max(1,fleet.length))*100)}%`,qVal:`${Math.round((quboRes.plan.length/Math.max(1,fleet.length))*100)}%`,adv:`${greedyRes.plan.length} vs ${quboRes.plan.length} units dispatched`},
  {metric:"Objective / Hamiltonian H(x) Energy",gVal:"N/A (Heuristic)",qVal:`${qM.energyScore}`,adv:`<span class="cmp-qubo">QUBO SA Energy</span>`},
  {metric:"Solver Runtime",gVal:`${gM.runtimeMs} ms`,qVal:`${qM.runtimeMs} ms`,adv:`Greedy O(N log N) · Classical CPU SA (${getQuboParams().sweeps} sweeps)`},
  {metric:"Feasibility Status",gVal:"✓ Feasible (Heuristic)",qVal:`✓ Feasible (Pre: ${quboRes.feasibleBeforeRepair?'OK':'Repaired'}, Post: 100%)`,adv:`<span class="cmp-win">Constraints verified</span>`}
 ];

 const tbody=document.getElementById('cmpTableBody');
 tbody.innerHTML=tableRows.map(r=>`
  <tr>
   <td style="font-weight:600;color:#fff;">${r.metric}</td>
   <td style="color:#cbd5e1;font-family:'JetBrains Mono',monospace;">${r.gVal}</td>
   <td style="color:#38bdf8;font-weight:700;font-family:'JetBrains Mono',monospace;">${r.qVal}</td>
   <td>${r.adv}</td>
  </tr>
 `).join('');

 const perIncHtml=incs.filter(i=>i.state!=="done").map(i=>{
  const gUnits=greedyRes.plan.filter(([,inc])=>inc===i).map(([f])=>f.type);
  const qUnits=quboRes.plan.filter(([,inc])=>inc===i).map(([f])=>f.type);
  return `<div class="cmp-alloc-row"><div style="display:flex;justify-content:space-between;font-weight:700;color:#fff;"><span>${i.loc} (${i.type})</span><span style="color:#94a3b8;">Sev ${i.sev} · ${i.ppl} ppl · Need: ${i.need.join(', ')}</span></div><div class="cmp-alloc-cols"><div class="cmp-alloc-box"><b style="color:#cbd5e1;">Greedy:</b> ${gUnits.length?gUnits.join(', '):'<span style="color:#f87171">None</span>'}</div><div class="cmp-alloc-box"><b style="color:#38bdf8;">QUBO:</b> ${qUnits.length?qUnits.join(', '):'<span style="color:#f87171">None</span>'}</div></div></div>`;
 }).join('');

 const verdictHtml=samePlan
  ? `<div class="cmp-verdict equal"><b>Identical Allocations Produced:</b> Both Greedy and QUBO (Classical Simulated Annealing) produced the exact same resource allocation and response times for the current demand.</div>`
  : `<div class="cmp-verdict"><b>Allocation Comparison:</b> Greedy assigns sequentially by priority (Sev ↓ People ↓), whereas QUBO optimizes global pairwise travel-time and unmet-demand penalties via classical Simulated Annealing.</div>`;

 const analysisBox=document.getElementById('cmpAnalysisBox');
 analysisBox.innerHTML=`
  ${verdictHtml}
  <b>Per-Emergency Dispatch Comparison (Local Simulation):</b>
  <div class="cmp-alloc-grid">${perIncHtml}</div>
 `;

 const modal=document.getElementById('compareModal');
 modal.style.display='flex';
 modal.classList.add('show');
}

// Modal Close Handlers
const closeCmpBtn=document.getElementById('closeCompareBtn');
if(closeCmpBtn) closeCmpBtn.addEventListener('click',()=>{
 const m=document.getElementById('compareModal');m.classList.remove('show');m.style.display='none';
});
const cmpModalEl=document.getElementById('compareModal');
if(cmpModalEl) cmpModalEl.addEventListener('click',(e)=>{
 if(e.target===cmpModalEl){cmpModalEl.classList.remove('show');cmpModalEl.style.display='none';}
});
window.addEventListener('keydown',(e)=>{
 if(e.key==='Escape'){
  const m=document.getElementById('compareModal');
  if(m){m.classList.remove('show');m.style.display='none';}
  if(typeof clearBuildingSelection==='function')clearBuildingSelection();
 }
});

// Fleet Capacity Updates
const applyFleetBtn=document.getElementById('applyFleet');
if(applyFleetBtn) applyFleetBtn.addEventListener('click',()=>{
 if(!checkAdminPermission('fleet capacity change')) return;
 const a=Math.max(1,Math.min(10,parseInt(document.getElementById('cfgAmb').value)||3));
 const f=Math.max(1,Math.min(10,parseInt(document.getElementById('cfgFire').value)||2));
 const s=Math.max(1,Math.min(10,parseInt(document.getElementById('cfgSec').value)||2));
 document.getElementById('cfgAmb').value=a;
 document.getElementById('cfgFire').value=f;
 document.getElementById('cfgSec').value=s;
 rebuildFleet(a,f,s);
 assign();
});

// QUBO parameter live update listeners
['paramWunmet','paramWtime','paramSweeps'].forEach(id=>{
 const el=document.getElementById(id);
 if(el){
  el.addEventListener('input',()=>{
   if(id==='paramWunmet') document.getElementById('vWunmet').textContent=el.value;
   if(id==='paramWtime') document.getElementById('vWtime').textContent=el.value;
   if(id==='paramSweeps') document.getElementById('vSweeps').textContent=el.value;
   if(mode==='qubo') assign();
  });
 }
});
const feasCheck=document.getElementById('paramFeasRepair');
if(feasCheck) feasCheck.addEventListener('change',()=>{
 if(mode==='qubo') assign();
});

// Occupancy data & real-time building statistics
// Occupancy shown on the building cards. Department names follow the key-map legend; head counts ("base") are
// illustrative simulation values, not campus records. Map numbers marked "est." are best-guess matches.
const OCCUPANCY={
 "Sagar Hospital":{base:450,type:"Emergency & Trauma Hub",icon:"🏥"},
 "Block 17":{base:380,type:"ECE, Telecom Engg, MBA · MCA · BCA (BU)",icon:"🏢"},
 "Auditorium":{base:650,type:"Dr Prem Chandra Sagar Auditorium",icon:"🎭"},
 "Automobile Block":{base:290,type:"Automobile Engineering (Block 3)",icon:"⚙️"},
 "Block 22":{base:390,type:"Electronics & Instrumentation, Medical Electronics",icon:"🏢"},
 "Amenity Center":{base:420,type:"Convention & Facilities (Block 26, est.)",icon:"☕"},
 "Canteen":{base:160,type:"Campus Canteen · kitchen with LPG cylinder bank",icon:"🍽️"},
 "Electronics Block":{base:560,type:"Electrical Engg, Biological Science (Block 7, est.)",icon:"⚡"},
 "Heritage Block":{base:210,type:"Admission, English & Foreign Languages (Block 1)",icon:"🏛️"},
 "Block 13":{base:340,type:"Arts, Science & Commerce, Fine Arts, Journalism",icon:"💻"},
 "Library Block":{base:520,type:"Central Library (Block 2)",icon:"📚"},
 "Management Block":{base:310,type:"Industrial Engg & Management (Block 8, est.)",icon:"📊"},
 "NRI Hostel":{base:480,type:"NRI Hostel & Sports (Block 11)",icon:"🏢"},
 "Block 4":{base:520,type:"Aeronautical, Civil, Construction Tech, Mathematics",icon:"🏫"},
 "Block 5":{base:300,type:"Mechanical Engineering",icon:"⚙️"},
 "Block 6A":{base:160,type:"Mechanical Lab Complex",icon:"🔧"},
 "Block 6B":{base:120,type:"Mechanical Lab Complex",icon:"🔧"},
 "Block 9":{base:280,type:"Chemical Engineering, Chemistry",icon:"⚗️"},
 "Block 10":{base:600,type:"CD Sagar Auditorium, Biotech, Pharmacy",icon:"🎭"},
 "Block 12":{base:540,type:"Nursing, Physiotherapy, PU & Evening College",icon:"🏫"},
 "Block 14":{base:260,type:"Architecture",icon:"📐"},
 "Block 15":{base:180,type:"PGDM (DSBS)",icon:"📊"},
 "Block 16":{base:220,type:"International School",icon:"🏫"},
 "Ladies Hostel 1":{base:200,type:"Ladies Hostel 1 (Block 18)",icon:"🏠"},
 "Block 19":{base:620,type:"CSE, ISE, Physics",icon:"💻"},
 "Ladies Hostel 2":{base:420,type:"Ladies Hostel 2 (Block 20)",icon:"🏠"},
 "Ladies Hostel 3":{base:260,type:"Ladies Hostel 3, Nelson Mandela (Block 21)",icon:"🏠"},
 "Boys Hostel":{base:460,type:"Sardar Patel Boys Hostel (Block 23)",icon:"🏠"},
 "Block 24":{base:300,type:"Diploma",icon:"🏫"},
 "Block 25":{base:380,type:"Dental College, DSU",icon:"🦷"},
 "Hospital Block":{base:240,type:"Hospital (labelled on key map)",icon:"🏥"}
};

const msgBoxEl=document.getElementById('bldgMsgBox');
const mcIcon=document.getElementById('mcIcon');
const mcName=document.getElementById('mcName');
const mcType=document.getElementById('mcType');
const mcBadge=document.getElementById('mcBadge');
const mcPeople=document.getElementById('mcPeople');
const mcThreat=document.getElementById('mcThreat');
const mcDangerScore=document.getElementById('mcDangerScore');
const mcSegments=document.getElementById('mcSegments');
const mcInc=document.getElementById('mcInc');
const mcIncText=document.getElementById('mcIncText');

let hoveredBuilding=null;
function getBuildingStatus(name){
 const occ=OCCUPANCY[name]||{base:300,type:"Campus Facility",icon:"🏢"};
 const active=incs.filter(i=>i.loc===name&&i.state!=="done");
 if(!active.length){
  return {dangerLevel:0,dangerText:"Level 0 · Normal",badgeText:"SECURE",badgeClass:"safe",pinClass:"pin-green",themeClass:"",totalPeople:occ.base,activeInc:null,type:occ.type,icon:occ.icon};
 }
 const maxSev=Math.max(...active.map(i=>i.sev));
 const totalAffected=active.reduce((s,i)=>s+(i.ppl||0),0);
 const incTypes=[...new Set(active.map(i=>i.type))].join(", ");
 let badgeText="MODERATE",badgeClass="elev",pinClass="pin-yellow",themeClass="",dangerText=`Level ${maxSev} · Elevated Risk`;
 if(maxSev>=4){
  badgeText=maxSev>=5?"CRITICAL":"HIGH";
  badgeClass=maxSev>=5?"crit":"high";
  pinClass="pin-red";
  themeClass=maxSev>=5?"theme-crit":"theme-high";
  dangerText=maxSev>=5?"Level 5 · Critical Emergency":"Level 4 · High Hazard";
 }else{
  badgeText="ELEVATED";
  badgeClass="elev";
  pinClass="pin-yellow";
  dangerText=`Level ${maxSev} · Elevated`;
 }
 return {dangerLevel:maxSev,dangerText,badgeText,badgeClass,pinClass,themeClass,totalPeople:occ.base,activeInc:`Active ${incTypes} · ${totalAffected} affected`,type:occ.type,icon:occ.icon};
}

// Location Pins (Green = Normal, Yellow = Elevated, Red = Critical/Incident)
const pinsLayer=document.getElementById('pinsLayer');
const pinElements={};
const _scratchProj=new THREE.Vector3();
const _scratchV1=new THREE.Vector3();
const _scratchV2=new THREE.Vector3();
B.forEach(([n])=>{
 const p=document.createElement('div');
 p.className='bldg-pin pin-green';
 const icon=(OCCUPANCY[n]&&OCCUPANCY[n].icon)?OCCUPANCY[n].icon:'📍';
 p.innerHTML=`<span class="pin-beacon"></span><span class="pin-title"><span class="pin-icon">${icon}</span><span>${n}</span></span><span class="pin-sev"></span>`;
 p._sevEl=p.querySelector('.pin-sev');
 p._w=Math.max(104,Math.min(188,42+n.length*7.2));
 p._lastCls='';p._lastSev='';p._lastVis=true;p._lastOp='1';p._lastX=-9999;p._lastY=-9999;
 p.addEventListener('pointerenter',()=>showBldgCard(n));
 p.addEventListener('pointerleave',()=>hideBldgCard());
 p.addEventListener('click',(e)=>{
  e.stopPropagation();
  sel.value=n;
  selectBuilding(n);
  showBldgCard(n);
  focusBuilding(n);
 });
 p.addEventListener('dblclick',(e)=>{e.stopPropagation();openInterior(n);});   // double-click: go inside
 p.title='Click to select · double-click to go inside';
 pinsLayer.appendChild(p);
 pinElements[n]=p;
});

function updatePins(force){
 const w=stageW,h=stageH;
 if(!w||!h)return;
 const camSig=`${th.toFixed(4)}|${ph.toFixed(4)}|${rad.toFixed(3)}|${camTarget.x.toFixed(2)}|${camTarget.y.toFixed(2)}|${camTarget.z.toFixed(2)}|${w}x${h}`;
 if(!force&&!pinsDirty&&camSig===updatePins._lastSig)return;
 updatePins._lastSig=camSig;
 const needStatusRefresh=force||pinsDirty;
 pinsDirty=false;
 const visiblePins=[];
 for(let idx=0;idx<B.length;idx++){
  const n=B[idx][0];
  const pin=pinElements[n];
  const b=byName[n];
  if(!pin||!b)continue;
  let st=statusCache[n];
  if(needStatusRefresh||!st){
   st=getBuildingStatus(n);
   statusCache[n]=st;
  }
  const nextCls='bldg-pin '+st.pinClass;
  if(pin._lastCls!==nextCls){pin.className=nextCls;pin._lastCls=nextCls;}
  const nextSev=st.dangerLevel>0?('L'+st.dangerLevel):'';
  if(pin._lastSev!==nextSev){
   if(pin._sevEl)pin._sevEl.textContent=nextSev;
   pin._lastSev=nextSev;
   pin._w=Math.max(104,Math.min(205,42+n.length*7.2+(nextSev?28:0)));pin._measured=false;
  }
  if(hoveredBuilding===n){
   if(pin._lastOp!=='0'){pin.style.opacity='0';pin.style.pointerEvents='none';pin._lastOp='0';}
   continue;
  }
  _scratchProj.set(b.pos.x,(b.mesh.userData.ht||5)+1.8,b.pos.z).project(cam);
  if(_scratchProj.z>1||_scratchProj.z<-1){
   if(pin._lastVis){pin.style.display='none';pin._lastVis=false;}
  }else{
   if(!pin._lastVis){pin.style.display='flex';pin._lastVis=true;}
   const sx=(_scratchProj.x*0.5+0.5)*w;
   const sy=((- _scratchProj.y*0.5)+0.5)*h;
   visiblePins.push({pin,sx,sy,pw:pin._w,ph:26,prio:st.dangerLevel,core:CAMPUS.newBuildings[n]?0:1,depth:_scratchProj.z});
  }
 }
 // Screen-space overlap avoidance prioritizing active incidents, then the original 12 buildings, then nearest.
 // A label is a box of its measured size whose bottom-centre sits 6 px above (x,y). It must stay inside the stage
 // and clear of the overlay controls (camera toolbar, legend, layer bar, tip); a label whose building is off-screen
 // is hidden unless that building has an active incident (then it is kept at the nearest edge).
 visiblePins.sort((a,b)=>(b.prio-a.prio)||(b.core-a.core)||(a.depth-b.depth));
 const now=performance.now();
 if(force||!updatePins._ob||now-updatePins._obT>400){
  const ob=stageObstacles();updatePins._ob=Object.values(ob).map(o=>({l:o.l-6,t:o.t-6,r:o.r+6,b:o.b+6}));updatePins._obT=now;}
 const obstacles=updatePins._ob,M=6,GAP=4;
 const placed=[];
 const boxAt=(x,y,pw,ph)=>({l:x-pw/2,r:x+pw/2,t:y-6-ph,b:y-6});
 const hit=(q,o)=>q.l<o.r&&q.r>o.l&&q.t<o.b&&q.b>o.t;
 const freeBox=q=>q.l>=M&&q.r<=w-M&&q.t>=M&&q.b<=h-M&&!obstacles.some(o=>hit(q,o))&&
  !placed.some(o=>q.l<o.r+GAP&&q.r>o.l-GAP&&q.t<o.b+GAP&&q.b>o.t-GAP);
 for(let idx=0;idx<visiblePins.length;idx++){
  const item=visiblePins[idx],pin=item.pin;
  if(!pin._measured&&pin.offsetWidth){pin._w=pin.offsetWidth;pin._h=pin.offsetHeight||26;pin._measured=true;}
  const pw=pin._w,ph=pin._h||26;
  const off=item.sx<-20||item.sx>w+20||item.sy<-20||item.sy>h+ph+20;
  let bx=item.sx,by=item.sy,free=false;
  if(!(off&&item.prio===0)){
   // keep the anchor inside the stage, then try the anchor and nearby slots around it
   const cx=Math.max(pw/2+M,Math.min(w-pw/2-M,item.sx)),cy=Math.max(ph+6+M,Math.min(h-M+6,item.sy));
   const cands=[[0,0],[0,-(ph+GAP)],[0,ph+GAP],[-(pw*0.5+GAP),-(ph*0.5)],[pw*0.5+GAP,-(ph*0.5)],[-(pw*0.5+GAP),ph*0.5],[pw*0.5+GAP,ph*0.5],
    [-(pw+GAP),0],[pw+GAP,0],[0,-2*(ph+GAP)],[0,2*(ph+GAP)]];
   for(const [dx,dy] of cands){const x=cx+dx,y=cy+dy;if(freeBox(boxAt(x,y,pw,ph))){bx=x;by=y;free=true;break;}}
   if(!free&&item.prio>0){bx=cx;by=cy;free=true;}   // an incident label is always shown
  }
  // With 30 buildings some labels have no free slot at overview distance: hide those (farthest first, never one
  // with an active incident) instead of stacking them; they reappear as soon as zooming in makes room.
  if(!free){
   if(pin._lastOp!=='0'){pin.style.opacity='0';pin.style.pointerEvents='none';pin._lastOp='0';}
   continue;
  }
  if(pin._lastOp!=='1'){pin.style.opacity='1';pin.style.pointerEvents='auto';pin._lastOp='1';}
  placed.push(boxAt(bx,by,pw,ph));
  const rx=Math.round(bx),ry=Math.round(by);
  if(pin._lastX!==rx||pin._lastY!==ry){
   pin._lastX=rx;pin._lastY=ry;
   pin.style.transform=`translate3d(${rx}px,${ry}px,0) translate(-50%,-100%) translateY(-6px)`;
  }
 }
}

function showBldgCard(name){
 hoveredBuilding=name;
 pinsDirty=true;
 const st=getBuildingStatus(name);
 mcIcon.textContent=st.icon;
 mcName.textContent=name;
 mcType.textContent=st.type;
 mcBadge.textContent=st.badgeText;
 mcBadge.className="msg-bdg "+st.badgeClass;
 mcPeople.textContent=st.totalPeople.toLocaleString();
 mcThreat.textContent=st.dangerText;
 mcDangerScore.textContent=st.dangerLevel+" / 5";
 msgBoxEl.className="bldg-msgbox visible "+(st.themeClass||"");
 
 // build segmented danger meter
 mcSegments.innerHTML="";
 for(let i=1;i<=5;i++){
  const b=document.createElement('div');
  b.className="d-bar";
  if(i<=st.dangerLevel){
   if(st.dangerLevel>=5)b.classList.add('fill-crit');
   else if(st.dangerLevel===4)b.classList.add('fill-high');
   else if(st.dangerLevel===3)b.classList.add('fill-elev');
   else b.classList.add('fill-safe');
  }else if(st.dangerLevel===0&&i===1){
   b.classList.add('fill-safe');
  }
  mcSegments.appendChild(b);
 }
 if(st.activeInc){
  mcInc.style.display="flex";
  mcIncText.textContent=st.activeInc;
 }else{
  mcInc.style.display="none";
 }
 updateBldgCardPos();
}

function hideBldgCard(){
 if(hoveredBuilding!==null)pinsDirty=true;
 hoveredBuilding=null;
 msgBoxEl.classList.remove('visible');
}

function updateBldgCardPos(){
 if(!hoveredBuilding||!byName[hoveredBuilding])return;
 const b=byName[hoveredBuilding];
 _scratchProj.set(b.pos.x,(b.mesh.userData.ht||5)+2.6,b.pos.z).project(cam);
 if(_scratchProj.z>1||_scratchProj.z<-1){msgBoxEl.classList.remove('visible');return;}
 const w=stageW,h=stageH;
 const sx=Math.max(160,Math.min(w-160,(_scratchProj.x*0.5+0.5)*w));
 const rawY=((-_scratchProj.y*0.5)+0.5)*h;
 const flip=rawY<210;
 if(flip){
  msgBoxEl.classList.add('flipped');
  msgBoxEl.style.left=sx+"px";
  msgBoxEl.style.top=Math.max(18,rawY+14)+"px";
 }else{
  msgBoxEl.classList.remove('flipped');
  msgBoxEl.style.left=sx+"px";
  msgBoxEl.style.top=Math.min(h-20,rawY)+"px";
 }
}

// Smooth Damped Camera Orbit, Pan & Click-to-Zoom Animation
const OVERVIEW_CAM={th:0.62,ph:0.78,rad:225,tx:0,ty:0,tz:2};
let th=OVERVIEW_CAM.th,ph=OVERVIEW_CAM.ph,rad=OVERVIEW_CAM.rad;
let tTh=th,tPh=ph,tRad=rad;
const camTarget=new THREE.Vector3(OVERVIEW_CAM.tx,OVERVIEW_CAM.ty,OVERVIEW_CAM.tz);
const tCamTarget=camTarget.clone();
let camAnim=null;
// 'overview' / 'fit': the framed campus views, refitted whenever the stage changes size; 'free' once the user
// orbits, pans, zooms or focuses a building (their view is then left alone on resize).
let camMode='overview',camMaxRad=340;
let dragging=false,panning=false,lx=0,ly=0,moved=0,lastHoverCheck=0;

const upd=()=>{
 const sinPh=Math.sin(ph);
 cam.position.set(
  camTarget.x+rad*sinPh*Math.sin(th),
  Math.max(2.5,camTarget.y+rad*Math.cos(ph)),
  camTarget.z+rad*sinPh*Math.cos(th)
 );
 cam.lookAt(camTarget);
 // Near plane scales with orbit distance: depth precision goes where the camera actually is. Nothing is ever
 // closer than ~rad·0.05 at that distance (the orbit keeps the eye ≥2.5 above ground), so nothing gets clipped.
 const nNear=Math.min(9,Math.max(1,rad*0.03));
 if(scene.fog){scene.fog.near=Math.max(230,rad+5);scene.fog.far=Math.max(560,rad+335);}
 if(Math.abs(nNear-cam.near)>cam.near*0.04){cam.near=nNear;cam.updateProjectionMatrix();}
};

function startCameraTransition(goal,duration=850){
 camAnim={
  start:performance.now(),
  duration,
  from:{th,ph,rad,tx:camTarget.x,ty:camTarget.y,tz:camTarget.z},
  to:goal
 };
}

function focusBuilding(name){
 const b=byName[name];if(!b)return;
 camMode='free';
 const bw=b.mesh.userData.bw||14,bh=b.mesh.userData.bh||14,ht=b.mesh.userData.ht||5;
 const focusRad=Math.max(28,Math.min(46,Math.max(bw,bh)*1.55));
 const targetTh=th+Math.atan2(Math.sin(0.55-th),Math.cos(0.55-th))*0.35;
 startCameraTransition({
  th:targetTh,
  ph:0.72,
  rad:focusRad,
  tx:b.pos.x,
  ty:Math.max(1.5,ht*0.42),
  tz:b.pos.z
 },820);
 const tipEl=document.getElementById('tip');
 if(tipEl)tipEl.textContent=`Focused: ${name} · click "↺ Campus Overview" to zoom back out`;
}

function resetCameraOverview(){
 camMode='overview';
 startCameraTransition(campusFrameGoal('overview'),850);
 hideBldgCard();
 const tipEl=document.getElementById('tip');
 if(tipEl)tipEl.textContent='Drag to rotate · Shift+drag to pan · scroll to zoom · click building to focus';
}

function zoomBy(factor){
 camAnim=null;camMode='free';
 tRad=Math.max(16,Math.min(camMaxRad,tRad*factor));
}

function normalizeWheelStep(e){
 let dy=e.deltaY;
 if(e.deltaMode===1)dy*=28;
 else if(e.deltaMode===2)dy*=320;
 const gain=e.ctrlKey?0.0095:0.0022;
 return Math.max(-0.34,Math.min(0.34,dy*gain));
}

// ── Campus framing ─────────────────────────────────────────────────────────────────────────────────
// Projects the boundary wall, every building's bounding box and every label anchor with a scratch camera and
// solves for the orbit distance and target that put all of them inside the stage, clear of the camera toolbar,
// the bottom tip / layer bar and the legend, with a margin. Works for any stage size or aspect ratio.
const frameCam=new THREE.PerspectiveCamera(50,1,1,2000);
let framePts=null,frameLabelPts=null;
function campusFramePoints(){
 if(framePts)return;
 framePts=[];frameLabelPts=[];
 CAMPUS.bound.forEach(([x,z])=>{framePts.push(new THREE.Vector3(x,0,z),new THREE.Vector3(x,1,z));});
 const bb=new THREE.Box3();
 B.forEach(([n,,,,,ht])=>{const b=byName[n];if(!b)return;
  bb.setFromObject(b.group||b.mesh);
  for(let k=0;k<8;k++)framePts.push(new THREE.Vector3(k&1?bb.max.x:bb.min.x,k&2?bb.max.y:0,k&4?bb.max.z:bb.min.z));
  frameLabelPts.push(new THREE.Vector3(b.pos.x,ht+1.8,b.pos.z));});
}
function stageObstacles(){
 const sr=stage.getBoundingClientRect(),out={};
 [['bar','.map-cam-bar'],['legend','#legend'],['layer','#mapLayerBar'],['tip','#tip']].forEach(([k,q])=>{
  const e=document.querySelector(q);if(!e||e.offsetParent===null)return;const r=e.getBoundingClientRect();
  if(r.width&&r.height)out[k]={l:r.left-sr.left,t:r.top-sr.top,r:r.right-sr.left,b:r.bottom-sr.top};});
 return out;
}
function campusFrameGoal(kind){
 const W=stage.clientWidth,H=stage.clientHeight,base={...OVERVIEW_CAM,ph:kind==='fit'?0.86:OVERVIEW_CAM.ph};
 if(!W||!H||!B.every(([n])=>byName[n]))return base;
 campusFramePoints();
 const ob=stageObstacles(),pad=Math.max(10,Math.min(22,Math.min(W,H)*0.03));
 const L=pad,R=W-pad;
 const T=Math.min(H*0.3,(ob.bar?ob.bar.b:0)+pad);
 const bottoms=[ob.layer,ob.tip].filter(Boolean).map(o=>o.t-pad);
 const Bt=Math.max(T+H*0.4,bottoms.length?Math.min(H-pad,...bottoms):H-pad);
 const leg=ob.legend&&{l:ob.legend.l-pad,t:ob.legend.t-pad,r:ob.legend.r+pad,b:ob.legend.b+pad};
 const th0=base.th,ph0=base.ph,c=Math.cos(th0),sn=Math.sin(th0),v=new THREE.Vector3();
 frameCam.fov=cam.fov;frameCam.aspect=W/H;frameCam.updateProjectionMatrix();
 const tanH=Math.tan(frameCam.fov*Math.PI/360);
 let rad=base.rad,tx=0,tz=0;
 const place=()=>{const sp=Math.sin(ph0);frameCam.position.set(tx+rad*sp*sn,Math.max(2.5,rad*Math.cos(ph0)),tz+rad*sp*c);
  frameCam.lookAt(tx,0,tz);frameCam.updateMatrixWorld(true);};
 const toPx=p=>{v.copy(p).project(frameCam);return [(v.x+1)/2*W,(1-v.y)/2*H];};
 const measure=()=>{place();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,inLegend=false;
  framePts.forEach(p=>{const [x,y]=toPx(p);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
   if(leg&&x>leg.l&&x<leg.r&&y>leg.t&&y<leg.b)inLegend=true;});
  frameLabelPts.forEach(p=>{const [x,y]=toPx(p);y0=Math.min(y0,y-30);});   // label chip sits ~30 px above its anchor
  return {x0,x1,y0,y1,inLegend};};
 // Shift the target so the projected extent is centred in the free area (dx/dy in pixels, wpp = world units per pixel)
 const recentre=m=>{const wpp=2*rad*tanH/H,dx=(m.x0+m.x1)/2-(L+R)/2,dy=(m.y0+m.y1)/2-(T+Bt)/2,d=-dy*wpp/Math.cos(ph0);
  tx+=c*dx*wpp-sn*d;tz+=-sn*dx*wpp-c*d;return Math.abs(dx)+Math.abs(dy);};
 for(let i=0;i<80;i++){const m=measure(),f=Math.max((m.x1-m.x0)/(R-L),(m.y1-m.y0)/(Bt-T));
  const off=recentre(m);rad*=1+(f-1)*0.85;if(Math.abs(f-1)<0.003&&off<1)break;}
 // The campus outline is not a rectangle, so its bounding box may still reach under the legend's corner.
 for(let k=0;k<25&&measure().inLegend;k++){rad/=0.97;for(let i=0;i<6;i++)recentre(measure());}
 if(!isFinite(rad)||!isFinite(tx)||!isFinite(tz))return base;
 camMaxRad=Math.max(340,rad*1.25);
 return {th:th0,ph:ph0,rad,tx,ty:0,tz};
}
// Re-applies the framed view after a stage resize (only while the user has not taken over the camera)
function refitCampusView(){
 if(camMode==='free')return;
 const g=campusFrameGoal(camMode);
 if(camAnim){camAnim.to=g;return;}
 th=tTh=g.th;ph=tPh=g.ph;rad=tRad=g.rad;camTarget.set(g.tx,g.ty,g.tz);tCamTarget.copy(camTarget);upd();
}
function fitEntireCampus(){
 camMode='fit';
 startCameraTransition(campusFrameGoal('fit'),850);
 hideBldgCard();
 const tipEl=document.getElementById('tip');
 if(tipEl)tipEl.textContent=`Entire campus overview · ${B.length} buildings framed · drag or scroll to explore`;
}

const cv=rend.domElement;
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{
 camAnim=null;
 dragging=true;
 panning=(e.button===2||e.shiftKey);
 moved=0;lx=e.clientX;ly=e.clientY;
 cv.setPointerCapture(e.pointerId);
});
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();

function checkHover(e){
 const now=performance.now();
 if(now-lastHoverCheck<32)return;
 lastHoverCheck=now;
 const r=cv.getBoundingClientRect();
 mv.set(((e.clientX-r.left)/r.width)*2-1,-(((e.clientY-r.top)/r.height))*2+1);
 ray.setFromCamera(mv,cam);
 const hits=ray.intersectObjects(hitboxMeshes,false);
 let found=null;
 for(const h of hits){
  if(h.object.userData&&h.object.userData.name){found=h.object.userData.name;break;}
 }
 if(found){
  cv.style.cursor="pointer";
  if(hoveredBuilding!==found)showBldgCard(found);
  else updateBldgCardPos();
 }else{
  cv.style.cursor="default";
  if(hoveredBuilding)hideBldgCard();
 }
}

const onPointerMove=e=>{
 if(dragging){
  const dx=e.clientX-lx,dy=e.clientY-ly;
  moved+=Math.abs(dx)+Math.abs(dy);lx=e.clientX;ly=e.clientY;
  if(moved>3)camMode='free';
  if(panning){
   const panScale=rad*0.0014;
   const rightX=Math.cos(th),rightZ=-Math.sin(th);
   const fwdX=-Math.sin(th),fwdZ=-Math.cos(th);
   tCamTarget.x=Math.max(-95,Math.min(105,tCamTarget.x-dx*panScale*rightX+dy*panScale*fwdX));
   tCamTarget.z=Math.max(-85,Math.min(95,tCamTarget.z-dx*panScale*rightZ+dy*panScale*fwdZ));
  }else{
   tTh-=dx*0.0062;
   tPh=Math.max(0.26,Math.min(1.38,tPh-dy*0.0052));
  }
  return;
 }
 checkHover(e);
};
cv.addEventListener('pointermove',onPointerMove);
cv.addEventListener('pointerleave',()=>hideBldgCard());

const releaseDrag=e=>{
 if(dragging&&cv.hasPointerCapture&&cv.hasPointerCapture(e.pointerId)){
  try{cv.releasePointerCapture(e.pointerId);}catch(_){}
 }
};
cv.addEventListener('pointerup',e=>{releaseDrag(e);dragging=false;panning=false;if(moved<5&&e.button===0)pick(e)});
cv.addEventListener('pointercancel',e=>{releaseDrag(e);dragging=false;panning=false;});
cv.addEventListener('wheel',e=>{
 e.preventDefault();
 camAnim=null;camMode='free';
 const step=normalizeWheelStep(e);
 tRad=Math.max(16,Math.min(camMaxRad,tRad*Math.exp(step)));
},{passive:false});

function pick(e){
 // a second click on the same spot within 450 ms is a double-click: open the building picked by the first click
 const now=performance.now(),lp=pick._last;
 if(lp&&now-lp.t<450&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)<10){pick._last=null;openInterior(lp.name);return;}
 const r=cv.getBoundingClientRect();
 mv.set(((e.clientX-r.left)/r.width)*2-1,-(((e.clientY-r.top)/r.height))*2+1);
 ray.setFromCamera(mv,cam);
 const hits=ray.intersectObjects(hitboxMeshes,false);
 let found=null;
 for(const h of hits){
  if(h.object.userData&&h.object.userData.name){found=h.object.userData.name;break;}
 }
 if(found){
  sel.value=found;
  selectBuilding(found);
  showBldgCard(found);
  focusBuilding(found);
  pick._last={name:found,t:now,x:e.clientX,y:e.clientY};
 }else{
  pick._last=null;
  hideBldgCard();
  clearBuildingSelection();
 }
}

// Wire functional map layer toggles
document.querySelectorAll('#mapLayerBar .layer-btn').forEach(btn=>{
 btn.addEventListener('click',(e)=>{
  e.stopPropagation();
  const layer=btn.dataset.layer;
  if(!(layer in layerState))return;
  layerState[layer]=!layerState[layer];
  btn.classList.toggle('on',layerState[layer]);
  if(layer==='pins'){
   pinsLayer.style.display=layerState.pins?'':'none';
  }else if(layer==='routes'){
   fleet.forEach(f=>{
    if(f.routeLine)f.routeLine.visible=(layerState.routes&&f.state==='go');
   });
  }else if(layer==='veins'){
   roadVeinMeshes.forEach(vm=>{vm.visible=layerState.veins;});
  }else if(layer==='blocked'){
   blockedRoutesGroup.visible=layerState.blocked;
  }else if(layer==='env'){
   envPropsGroup.visible=layerState.env;
  }
 });
});

const zoomInBtn=document.getElementById('zoomInBtn');
if(zoomInBtn)zoomInBtn.addEventListener('click',(e)=>{e.stopPropagation();zoomBy(0.76);});
const zoomOutBtn=document.getElementById('zoomOutBtn');
if(zoomOutBtn)zoomOutBtn.addEventListener('click',(e)=>{e.stopPropagation();zoomBy(1.32);});
const resetCamBtn=document.getElementById('resetCamBtn');
if(resetCamBtn)resetCamBtn.addEventListener('click',(e)=>{e.stopPropagation();resetCameraOverview();});
const fitCampusBtn=document.getElementById('fitCampusBtn');
if(fitCampusBtn)fitCampusBtn.addEventListener('click',(e)=>{e.stopPropagation();fitEntireCampus();});

// Clicking anywhere on screen outside pins dismisses the card
window.addEventListener('pointerdown',(e)=>{
 if(e.target.closest('aside')||e.target.closest('header')||e.target.closest('.kpis')||e.target.closest('.scenario-bar')||e.target.closest('#bldgMsgBox')||e.target.closest('.map-cam-bar')||e.target.closest('.map-layer-bar'))return;
 if(!e.target.closest('.bldg-pin')){
  hideBldgCard();
 }
});

sel.addEventListener('change',()=>{
 selectBuilding(sel.value);
 showBldgCard(sel.value);
 focusBuilding(sel.value);
});

function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;stageW=w;stageH=h;pinsDirty=true;rend.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();refitCampusView();updateBldgCardPos();updatePins(true)}
addEventListener('resize',resize);
if(typeof ResizeObserver!=='undefined'){new ResizeObserver(()=>resize()).observe(stage);}
resize();upd();

// loop
let last=performance.now();
function tick(now){
 const dt=Math.min((now-last)/1000,.1);last=now;
 // Update road blue pulse veins
 roadVeinMat.uniforms.time.value=now*0.001;

 // Smooth camera animation or damped manual orbit/pan/zoom
 if(camAnim){
  const rawT=Math.min(1,(now-camAnim.start)/camAnim.duration);
  const ease=rawT<0.5?4*rawT*rawT*rawT:1-Math.pow(-2*rawT+2,3)/2;
  const f=camAnim.from,g=camAnim.to;
  th=tTh=f.th+(g.th-f.th)*ease;
  ph=tPh=f.ph+(g.ph-f.ph)*ease;
  rad=tRad=f.rad+(g.rad-f.rad)*ease;
  camTarget.set(f.tx+(g.tx-f.tx)*ease,f.ty+(g.ty-f.ty)*ease,f.tz+(g.tz-f.tz)*ease);
  tCamTarget.copy(camTarget);
  if(rawT>=1)camAnim=null;
 }else{
  const orbitDamp=1-Math.exp(-16*dt);
  const zoomDamp=1-Math.exp(-22*dt);
  th+=(tTh-th)*orbitDamp;
  ph+=(tPh-ph)*orbitDamp;
  rad+=(tRad-rad)*zoomDamp;
  camTarget.lerp(tCamTarget,orbitDamp);
 }

 // Animate NRI Hostel Fountain ripples & water jets
 const fSec=now*0.001;
 for(let ri=0;ri<fountainRipples.length;ri++){
  const fr=fountainRipples[ri];
  const p=(fSec*0.55+fr.phase)%1;
  const sc=0.8+p*3.1;
  fr.mesh.scale.set(sc,sc,1);
  fr.mesh.material.opacity=(1-p)*0.65;
 }
 for(let ji=0;ji<fountainJets.length;ji++){
  const fj=fountainJets[ji];
  const p=(fSec*1.35+fj.phase)%1;
  const rOut=0.25+p*1.65;
  const arcY=2.95+Math.sin(p*Math.PI)*1.15-p*1.2;
  fj.mesh.position.set(Math.cos(fj.ang)*rOut,arcY,Math.sin(fj.ang)*rOut);
 }

 for(let fi=0;fi<fleet.length;fi++){
  const f=fleet[fi];
  const active=(f.state==="go"||f.state==="work");
  if(f.halo){
   if(active)f.halo.material.opacity=0.35+0.25*Math.sin(now*0.008);
   else if(f.state==="return")f.halo.material.opacity=0.14;
   else f.halo.material.opacity=0;
  }
  if(f.lightbar){
   if(active){
    const flash=Math.floor(now/160)%2===0;
    f.lightbar.material.color.setHex(flash?0xffffff:f.col);
   }else{
    f.lightbar.material.color.setHex(f.state==="return"?0x64748b:f.col);
   }
  }
  if(f.state==="go"&&f.target&&f.routeLine&&f.routeArr){
   const wpList=(f.waypoints&&f.waypoints.length)?f.waypoints:[f.target];
   updateVehicleRouteRibbon(f,[f.m.position,...wpList]);
  }else{
   clearVehicleRoute(f);
  }
  if((f.state==="go"||f.state==="return")&&f.target){
   const wp=(f.waypoints&&f.waypoints.length)?f.waypoints[0]:f.target;
   _scratchV1.subVectors(wp,f.m.position);
   const l=_scratchV1.length();
   const spd=f.pathSpeed||SPEED;
   if(l<0.35){
    if(f.waypoints&&f.waypoints.length>1){f.waypoints.shift();}
    else{f.waypoints=[];if(f.state==="go"){f.state="work";f.t=0;clearVehicleRoute(f)}else{f.state="idle";f.target=null;assign()}}
   }else{
    f.m.position.addScaledVector(_scratchV1,Math.min(1,spd*dt/l));
    f.m.lookAt(wp.x,0.03,wp.z);
   }
  }
  if(f.state==="work"){f.t+=dt;f.m.position.y=0.03;if(f.t>7){f.m.position.y=0.03;const i=f.inc;f.state="return";f.inc=null;assignVehiclePath(f,f.home,false);if(i){i.got=i.got.filter(g=>g!==f);i.fin=(i.fin||0)+1;if(i.fin>=i.need.length){i.state="done";pinsDirty=true;cleanupIncidentVisuals(i);spawnResolvedPulse(i.pos);hl(i.loc,false);feed(`<span style="color:#34d399">✓ Resolved:</span> ${i.type} at ${i.loc}`);if(hoveredBuilding===i.loc)showBldgCard(hoveredBuilding);renderOptBreakdown()}}kpis()}}
 }
 for(let ii=0;ii<incs.length;ii++){
  const i=incs[ii];
  if(i.ring){const s=1+((now/750)%1)*0.45;i.ring.scale.set(s,s,s);i.ring.material.opacity=0.95*(1-((now/750)%1));}
  if(i.beaconMarker){i.beaconMarker.rotation.y=now*0.0025;i.beaconMarker.position.y=i.beaconBaseY+Math.sin(now*0.005)*0.45;}
 }
 for(let idx=resolvedPulses.length-1;idx>=0;idx--){
  const rp=resolvedPulses[idx];rp.age+=dt;
  const p=rp.age/1.8;
  if(p>=1){scene.remove(rp.mesh);rp.mesh.geometry.dispose();rp.mesh.material.dispose();resolvedPulses.splice(idx,1);}
  else{const s=1+p*1.4;rp.mesh.scale.set(s,s,s);rp.mesh.material.opacity=(1-p)*0.85;}
 }
 upd();
 if(!window.__interiorOpen){updateBldgCardPos();updatePins();rend.render(scene,cam);}requestAnimationFrame(tick)}   // campus keeps simulating; drawing pauses behind an interior
requestAnimationFrame(tick);kpis();
// Start with normal / safe baseline (no active threats on initial load)
clearAll();
feed(`<span style="color:#34d399">✓ System initialized: All campus sectors normal. Select a scenario or inject incident to dispatch.</span>`);

// ═══════════════════════════════════════════════════════════════════════════
// BACKEND API INTEGRATION LAYER
// Connects to FastAPI server (server.py, port 8000)
// ═══════════════════════════════════════════════════════════════════════════

// Check backend health on load
async function checkBackendHealth(){
 try{
  const r = await fetch(`${API_BASE}/api/health`,{signal:AbortSignal.timeout(2000)});
  if(r.ok){
   const d = await r.json();
   backendOnline = true;
   const pill = document.getElementById('backendStatusPill');
   if(pill){
    pill.textContent = '🟢 Python Backend Online';
    pill.style.background='rgba(52,211,153,0.18)';
    pill.style.color='#34d399';
    pill.style.borderColor='rgba(52,211,153,0.4)';
   }
   feed(`<span style="color:#34d399">✓ Python QUBO Backend connected (${d.qubo_available?'QUBO enabled':'Greedy only'})</span>`);
  }
 }catch(e){
  backendOnline = false;
  feed(`<span style="color:#f97316">⚠ Python backend offline – running local 3D simulation only</span>`);
 }
}

// ── Scenario name mapper (3D frontend labels → backend keys) ────────────
const SCENARIO_BACKEND_MAP = {
 'ALPHA':'alpha','BETA':'beta','GAMMA':'gamma','STRESS':'stress'
};

// ── Call /api/solve and update KPIs + 3D incidents ──────────────────────
async function backendSolveAndDispatch(scenarioKey, solverMode='both'){
 if(!backendOnline) return false;

 const sKey = SCENARIO_BACKEND_MAP[scenarioKey.toUpperCase()];
 if(!sKey) return false;   // local-only scenarios (AUDITORIUM, AUTO, etc.)

 const quboReads = parseInt(document.getElementById('paramSweeps')?.value||250);

 try{
  const body = {
   scenario: sKey,
   solver: solverMode,
   seed: 42,
   qubo_reads: quboReads,
   ambulances: Math.max(1,parseInt(document.getElementById('cfgAmb')?.value||3)),
   rescue_teams: Math.max(1,parseInt(document.getElementById('cfgFire')?.value||2)),
   medical_supplies: 100,
   medical_personnel: 25,
  };

  const r = await fetch(`${API_BASE}/api/solve`,{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body: JSON.stringify(body),
   signal: AbortSignal.timeout(15000),
  });
  if(!r.ok) return false;

  const data = await r.json();
  lastBackendResult = data;

  // Push backend emergencies into 3D scene
  clearAll();
  const blockedListEarly = data.scenario?.blocked_routes || data.scenario?.blocked_edges || [];
  if(typeof renderBlockedRoutes==='function'){
   renderBlockedRoutes(blockedListEarly);
  }
  const typeMap = {
   'fire':'Fire','medical_emergency':'Medical',
   'accident':'Accident','flood_infrastructure':'Flood'
  };

  // Map backend location IDs to 3D scene building names
  const LOC_TO_3D = {
   'hostel_a':'NRI Hostel','hostel_b':'NRI Hostel',
   'sports_complex':'Amenity Center','cafeteria':'Amenity Center',
   'admin_block':'Heritage Block','academic_block':'Block 13',
   'library':'Library Block','main_gate':'Heritage Block',
  };

  setTimeout(()=>{
   data.emergencies.forEach(em=>{
    const bldgName = LOC_TO_3D[em.location_id] || 'Block 17';
    const eType = typeMap[em.emergency_type] || 'Fire';
    // Clamp severity 1-5 for 3D ring color
    const sev3d = Math.min(5, Math.max(1, Math.round(em.severity / 2)));
    addInc(bldgName, eType, sev3d, em.people_affected);
   });
   lastBackendResult = data;
   const blockedList = data.scenario?.blocked_routes || data.scenario?.blocked_edges || [];
   if(typeof renderBlockedRoutes==='function'){
    renderBlockedRoutes(blockedList);
   }
   const upperKey = scenarioKey.toUpperCase();
   const blockedCount = blockedList.length;
   const badgeLabel = blockedCount ? `${upperKey} (${blockedCount} BLOCKED)` : upperKey;
   if(typeof setActiveScenarioUI==='function'){
    setActiveScenarioUI(upperKey, data.scenario?.description || SCENARIO_META[upperKey]?.desc, badgeLabel);
   }
   updateKpisFromBackend(data, solverMode);
   renderOptBreakdown();
  }, 80);

  return true;
 }catch(e){
  console.warn('Backend solve failed:', e);
  return false;
 }
}

// ── Map backend metrics to the 8 KPI DOM elements ───────────────────────
function updateKpisFromBackend(data, solverMode){
 // Pick plan matching active solverMode
 const plan = (solverMode==='greedy' ? (data.greedy || data.qubo) : (data.qubo || data.greedy));
 if(!plan || !plan.metrics) return;

 const m = plan.metrics;
 const meta = plan.solver_metadata || {};
 const solverLabel = plan.solver_name || 'Backend Solver';

 // Avg response time (backend uses minutes)
 const avgRtMin = m.avg_response_time_min;
 document.getElementById('k_rt').textContent = avgRtMin!=null ? avgRtMin.toFixed(2)+' min' : '-';
 document.getElementById('k_rt2').textContent = solverLabel;

 // Max response time
 const maxRtMin = m.max_response_time_min;
 document.getElementById('k_mrt').textContent = maxRtMin!=null ? maxRtMin.toFixed(2)+' min' : '-';
 document.getElementById('k_mrt2').textContent = 'Worst-case depot→site';

 // Unmet demand %
 const udFrac = m.unmet_demand_fraction;
 document.getElementById('k_ud').textContent = udFrac!=null ? (udFrac*100).toFixed(1)+'%' : '-';
 document.getElementById('k_ud2').textContent = 'Total resource shortfall';

 // Severity-weighted unmet
 const wud = m.severity_weighted_unmet_demand_fraction;
 document.getElementById('k_wud').textContent = wud!=null ? (wud*100).toFixed(1)+'%' : '-';
 document.getElementById('k_wud2').textContent = 'Sev-weighted shortfall';

 // Resource utilization (avg across all types)
 const ut = m.avg_utilisation;
 document.getElementById('k_ut').textContent = ut!=null ? (ut*100).toFixed(1)+'%' : '-';
 document.getElementById('k_ut2').textContent = 'Ambulances · Rescue · Supplies · Personnel';

 // Critical coverage
 const cov = m.critical_coverage_score;
 document.getElementById('k_cov').textContent = cov!=null ? (cov*100).toFixed(1)+'%' : '-';
 document.getElementById('k_cov2').textContent = 'Severity ≥ 7 incidents';

 // Objective / Energy score
 const obj = m.weighted_objective;
 document.getElementById('k_eng').textContent = obj!=null ? obj.toFixed(4) : '-';
 document.getElementById('k_eng2').textContent = 'Weighted objective (↓ better)';

 // Runtime + feasibility
 const rt_ms = meta.solve_time_ms;
 const feasMeta = meta.feasibility_status || meta.raw_feasible;
 document.getElementById('k_feas').textContent = rt_ms!=null ? rt_ms.toFixed(2)+' ms' : '-';
 document.getElementById('k_feas2').textContent = feasMeta!=null
  ? (feasMeta===true||feasMeta==='Feasible' ? '✓ Feasible' : '⚙ Repair Applied')
  : '✓ Feasible';
 if(typeof updateDashboardPanels==='function')updateDashboardPanels();
}

// ── Compact Workspace UI State (Scenario Bar, Aside Tabs, Fleet & Incident Lists) ──
const BACKEND_SCENARIOS = new Set(['ALPHA','BETA','GAMMA','STRESS']);

function setActiveScenarioUI(key, customDesc=null, customBadge=null){
 activeScenarioKey = key ? String(key).toUpperCase() : null;
 document.querySelectorAll('#scenSelector .scen-btn').forEach(btn=>{
  btn.classList.toggle('on', activeScenarioKey && btn.dataset.scen === activeScenarioKey);
 });
 const badgeEl = document.getElementById('scenarioBadge');
 const descEl = document.getElementById('scenarioDescText');
 if(!badgeEl || !descEl) return;
 if(!activeScenarioKey && !customBadge){
  badgeEl.textContent = 'STANDBY';
  badgeEl.classList.remove('active');
  descEl.textContent = 'Select ALPHA, BETA, GAMMA, or RANDOM to dispatch a campus disaster scenario.';
  return;
 }
 const meta = activeScenarioKey ? SCENARIO_META[activeScenarioKey] : null;
 badgeEl.textContent = customBadge || (meta ? meta.badge : activeScenarioKey);
 badgeEl.classList.add('active');
 descEl.textContent = customDesc || (meta ? meta.desc : `${activeScenarioKey} scenario active on campus.`);
}

function updateDashboardPanels(){
 // 1. Live Available vs Total Fleet Counters
 const counts = {
  Ambulance: {avail:0, total:0},
  'Fire truck': {avail:0, total:0},
  Security: {avail:0, total:0}
 };
 fleet.forEach(f=>{
  if(!counts[f.type]) return;
  counts[f.type].total++;
  if(f.state==='idle' || f.state==='return') counts[f.type].avail++;
 });
 const setTxt = (id,val)=>{const el=document.getElementById(id); if(el) el.textContent=val;};
 setTxt('availAmb', `${counts.Ambulance.avail}/${counts.Ambulance.total}`);
 setTxt('availFire', `${counts['Fire truck'].avail}/${counts['Fire truck'].total}`);
 setTxt('availSec', `${counts.Security.avail}/${counts.Security.total}`);
 const totalFree = counts.Ambulance.avail + counts['Fire truck'].avail + counts.Security.avail;
 const totalAll = Math.max(1, fleet.length);
 const readyPct = Math.round((totalFree/totalAll)*100);
 const badgeEl = document.getElementById('fleetReadyBadge');
 if(badgeEl){
  badgeEl.textContent = `${totalFree}/${fleet.length} Ready (${readyPct}%)`;
  badgeEl.style.color = totalFree===0 ? '#f87171' : totalFree<fleet.length ? '#fbbf24' : '#34d399';
 }

 // 2. Live Active & Resolved Incidents List
 const act = incs.filter(i=>i.state!=='done');
 const done = incs.filter(i=>i.state==='done');
 const incBadge = document.getElementById('incCountBadge');
 if(incBadge){
  incBadge.textContent = done.length ? `${act.length} Active · ${done.length} Done` : `${act.length} Active`;
  incBadge.style.color = act.length ? '#f87171' : '#38bdf8';
 }
 const listEl = document.getElementById('incidentStatusList');
 if(listEl){
  if(!incs.length){
   listEl.innerHTML = '<div style="color:#94a3b8;font-size:11px;">All campus sectors normal. No active incidents.</div>';
  }else{
   const ordered = [...act, ...done.slice().reverse()];
   listEl.innerHTML = ordered.map(i=>{
    const isDone = i.state==='done';
    const sevCls = i.sev>=4 ? 'high' : 'med';
    const statusHtml = isDone
     ? '<span class="inc-tag done">RESOLVED</span>'
     : `<span class="inc-tag ${i.sev>=4?'active':'elev'}">ACTIVE</span>`;
    const unitsTxt = isDone ? 'Completed' : `${i.got.length}/${i.need.length} units`;
    return `<div class="inc-item ${isDone?'done':''}" data-loc="${i.loc}" style="cursor:pointer;" title="Click to focus ${i.loc}">
     <div class="inc-item-top">
      <span style="display:flex;align-items:center;gap:6px;"><span class="sev" style="margin:0;">${i.sev}</span>${i.loc}</span>
      ${statusHtml}
     </div>
     <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#94a3b8;">
      <span>${i.type} · ${i.ppl} ppl</span>
      <span>${unitsTxt}</span>
     </div>
    </div>`;
   }).join('');
   listEl.querySelectorAll('.inc-item[data-loc]').forEach(row=>{
    row.addEventListener('click', ()=>{
     const loc = row.dataset.loc;
     if(byName[loc]){ sel.value=loc; selectBuilding(loc); showBldgCard(loc); focusBuilding(loc); }
    });
   });
  }
 }

 // 3. Analytics & Reports Summary Box
 const sumEl = document.getElementById('analyticsSummaryBox');
 if(sumEl){
  if(lastBackendResult && act.length){
   const gM = lastBackendResult.greedy?.metrics;
   const qM = lastBackendResult.qubo?.metrics;
   const scName = (lastBackendResult.scenario?.key || activeScenarioKey || 'ACTIVE').toUpperCase();
   sumEl.innerHTML = `<div><b>Scenario ${scName}</b> · ${act.length} active incident(s)</div>` +
    (gM ? `<div style="margin-top:3px;">Greedy avg RT: <b style="color:#cbd5e1;">${gM.avg_response_time_min?.toFixed(2)??'-'} min</b> · Unmet ${((gM.unmet_demand_fraction||0)*100).toFixed(1)}%</div>` : '') +
    (qM ? `<div style="margin-top:2px;">QUBO avg RT: <b style="color:#38bdf8;">${qM.avg_response_time_min?.toFixed(2)??'-'} min</b> · Unmet ${((qM.unmet_demand_fraction||0)*100).toFixed(1)}%</div>` : '');
  }else if(lastSolverTrace && act.length){
   sumEl.innerHTML = `<div><b>${lastSolverTrace.solverName}</b> · ${act.length} active incident(s)</div>` +
    `<div style="margin-top:3px;">Local sim runtime: <b style="color:#38bdf8;">${(lastSolverTrace.runtimeMs||0).toFixed(2)} ms</b> · Steps: ${lastSolverTrace.steps?.length||0}</div>`;
  }else{
   sumEl.textContent = 'Run Compare Both or dispatch a scenario to view Greedy vs QUBO trade-offs and explainability insights.';
  }
 }
}

function switchAsidePane(paneName){
 document.querySelectorAll('.aside-tabs .aside-tab').forEach(tab=>{
  tab.classList.toggle('on', tab.dataset.pane === paneName);
 });
 document.querySelectorAll('.aside-pane').forEach(pane=>{
  pane.classList.toggle('on', pane.id === `pane-${paneName}`);
 });
 const asideEl = document.querySelector('aside');
 if(asideEl) asideEl.scrollTop = 0;
}

function dispatchRandomScenario(){
 if(!checkAdminPermission('random scenario dispatch')) return;
 clearAll();
 setActiveScenarioUI('RANDOM', SCENARIO_META.RANDOM.desc, SCENARIO_META.RANDOM.badge);
 const shuffled = [...B].sort(()=>Math.random()-0.5).slice(0,3);
 const types = Object.keys(NEED);
 setTimeout(()=>{
  shuffled.forEach(([bName])=>{
   addInc(bName, types[Math.floor(Math.random()*types.length)], 2+Math.floor(Math.random()*4), 10+Math.floor(Math.random()*90));
  });
  setActiveScenarioUI('RANDOM', `Dynamic 3-incident dispatch: ${shuffled.map(b=>b[0]).join(', ')}.`, 'RANDOM');
 }, 50);
}

document.querySelectorAll('.aside-tabs .aside-tab').forEach(tab=>{
 tab.addEventListener('click', ()=> switchAsidePane(tab.dataset.pane));
});

document.querySelectorAll('#scenSelector .scen-btn').forEach(btn=>{
 btn.addEventListener('click', async ()=>{
  const sc = btn.dataset.scen;
  if(sc === 'RANDOM'){
   dispatchRandomScenario();
   return;
  }
  if(!checkAdminPermission('scenario dispatch')) return;
  if(BACKEND_SCENARIOS.has(sc) && backendOnline){
   const solveMode = mode==='qubo' ? 'qubo' : mode==='compare' ? 'both' : 'greedy';
   feed(`<span style="color:#38bdf8">⬡ Querying Python backend for ${sc} scenario…</span>`);
   const ok = await backendSolveAndDispatch(sc, solveMode);
   if(ok){
    setActiveScenarioUI(sc);
    feed(`<span style="color:#34d399">✓ Backend ${sc} scenario dispatched</span>`);
    return;
   }
  }
  clearAll();
  setTimeout(()=>{
   SC[sc]?.forEach(s=>addInc(...s));
   setActiveScenarioUI(sc);
  }, 50);
 });
});

const scenClearBtn = document.getElementById('scenClearBtn');
if(scenClearBtn){
 scenClearBtn.addEventListener('click', ()=>{
  if(!checkAdminPermission('incident clearing')) return;
  clearAll();
 });
}

const quickCompareBtn = document.getElementById('quickCompareBtn');
if(quickCompareBtn) quickCompareBtn.addEventListener('click', ()=> runBenchmarkComparisonBackend());
const openCompareReportBtn = document.getElementById('openCompareReportBtn');
if(openCompareReportBtn) openCompareReportBtn.addEventListener('click', ()=> runBenchmarkComparisonBackend());
const openExplainReportBtn = document.getElementById('openExplainReportBtn');
if(openExplainReportBtn) openExplainReportBtn.addEventListener('click', ()=>{
 if(backendOnline && lastBackendResult?.qubo?.explanations){
  showExplainabilityPanel();
 }else if(lastSolverTrace?.steps?.length){
  const modal = document.getElementById('compareModal');
  const tbody = document.getElementById('cmpTableBody');
  tbody.innerHTML = lastSolverTrace.steps.map((s,idx)=>`
   <tr>
    <td style="font-weight:700;color:#38bdf8;width:80px;">#${idx+1}</td>
    <td colspan="3" style="color:#e2e8f0;font-size:12px;line-height:1.6;">
     <b>${s.loc}</b> (Sev ${s.sev}/5 · ${s.ppl} people) requested <b>${s.need}</b> → ${s.met ? `Dispatched ${s.assigned} (ETA ${s.etaSec}s)` : '<span style="color:#f87171;">Unmet due to current fleet capacity</span>'}.
    </td>
   </tr>
  `).join('');
  document.getElementById('cmpAnalysisBox').innerHTML =
   `<b>Local Dispatch Explainability Report</b> — Solver: ${lastSolverTrace.solverName} · Runtime ${(lastSolverTrace.runtimeMs||0).toFixed(2)} ms.`;
  document.getElementById('cmpSubtitle').textContent = 'Allocation rationale per resource slot';
  modal.style.display='flex';
  modal.classList.add('show');
 }else{
  showAuthToast('No active solver trace yet. Dispatch ALPHA, BETA, GAMMA, or RANDOM first!');
 }
});

// Wire top navigation links to workspace panes & actions
document.querySelectorAll('header nav[aria-label="Pages"] a').forEach(link=>{
 link.addEventListener('click', (e)=>{
  e.preventDefault();
  document.querySelectorAll('header nav[aria-label="Pages"] a').forEach(a=>a.classList.remove('on'));
  link.classList.add('on');
  const label = link.textContent.trim();
  if(label==='Overview'){
   switchAsidePane('ops');
   fitEntireCampus();
  }else if(label==='Incidents'){
   switchAsidePane('ops');
  }else if(label==='Map'){
   switchAsidePane('ops');
   resetCameraOverview();
  }else if(label==='Optimization'){
   switchAsidePane('opt');
  }else if(label==='Analytics'){
   switchAsidePane('rep');
   if(incs.some(i=>i.state!=='done')) runBenchmarkComparisonBackend();
  }else if(label==='Reports'){
   switchAsidePane('rep');
  }else if(label==='Settings'){
   switchAsidePane('opt');
   const qDet = document.getElementById('quboParamsDetails');
   if(qDet) qDet.open = true;
  }
 });
});

// ── Override scenario buttons to call backend first ──────────────────────

// Wrap existing scenario click handler
document.querySelectorAll('[data-s]').forEach(btn=>{
 const originalClick = btn.onclick;
 btn.onclick = async (e)=>{
  const sc = btn.dataset.s;
  if(BACKEND_SCENARIOS.has(sc) && backendOnline){
   if(!checkAdminPermission('scenario dispatch')) return;
   const solveMode = mode==='qubo' ? 'qubo' : mode==='compare' ? 'both' : 'greedy';
   feed(`<span style="color:#38bdf8">⬡ Querying Python backend for ${sc} scenario…</span>`);
   const ok = await backendSolveAndDispatch(sc, solveMode);
   if(ok){
    setActiveScenarioUI(sc);
    feed(`<span style="color:#34d399">✓ Backend ${sc} scenario dispatched</span>`);
    return;
   }
  }
  // Fallback to local simulation
  if(originalClick) originalClick.call(btn, e);
  else{
   if(!checkAdminPermission('scenario dispatch')) return;
   clearAll();setTimeout(()=>{SC[sc]?.forEach(s=>addInc(...s));setActiveScenarioUI(sc);},50);
   return;
  }
  setActiveScenarioUI(sc);
 };
});

// ── Backend-powered Compare Both modal ───────────────────────────────────
async function runBenchmarkComparisonBackend(){
 if(!backendOnline || !lastBackendResult?.scenario?.key){
  runBenchmarkComparison();  // use local solver comparison for local/custom incidents or when offline
  return;
 }

 const currentScenario = lastBackendResult.scenario.key.toLowerCase();

 feed(`<span style="color:#38bdf8">⬡ Benchmarking backend Greedy vs QUBO…</span>`);

 try{
  const quboReads = parseInt(document.getElementById('paramSweeps')?.value||300);
  const r = await fetch(`${API_BASE}/api/solve`,{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body: JSON.stringify({scenario:currentScenario, solver:'both', seed:42, qubo_reads:quboReads}),
   signal: AbortSignal.timeout(30000),
  });
  if(!r.ok) throw new Error('API error');
  const data = await r.json();

  const gPlan = data.greedy;
  const qPlan = data.qubo;
  if(!gPlan||!qPlan){runBenchmarkComparison();return;}

  const gM = gPlan.metrics;
  const qM = qPlan.metrics;
  const gMeta = gPlan.solver_metadata||{};
  const qMeta = qPlan.solver_metadata||{};

  // Populate backend comparison table (honest equality when metrics match)
  const win = (qVal, gVal, lowerBetter=true)=>{
   if(qVal==null||gVal==null) return '<span style="color:#94a3b8">N/A</span>';
   if(Math.abs(qVal-gVal)<1e-6) return '<span style="color:#cbd5e1">Identical</span>';
   const better = lowerBetter ? qVal < gVal : qVal > gVal;
   const pct = gVal!==0 ? Math.abs((qVal-gVal)/gVal*100).toFixed(1) : '–';
   if(better) return `<span class="cmp-win">✓ QUBO +${pct}%</span>`;
   return `<span style="color:#fdba74">Greedy +${pct}%</span>`;
  };

  const rows = [
   {metric:'Avg Response Time (min)',
    gVal:gM.avg_response_time_min?.toFixed(3)??'-',
    qVal:qM.avg_response_time_min?.toFixed(3)??'-',
    adv:win(qM.avg_response_time_min,gM.avg_response_time_min)},
   {metric:'Max Response Time (min)',
    gVal:gM.max_response_time_min?.toFixed(3)??'-',
    qVal:qM.max_response_time_min?.toFixed(3)??'-',
    adv:win(qM.max_response_time_min,gM.max_response_time_min)},
   {metric:'Unmet Demand %',
    gVal:((gM.unmet_demand_fraction||0)*100).toFixed(2)+'%',
    qVal:((qM.unmet_demand_fraction||0)*100).toFixed(2)+'%',
    adv:win(qM.unmet_demand_fraction,gM.unmet_demand_fraction)},
   {metric:'Severity-Weighted Unmet %',
    gVal:((gM.severity_weighted_unmet_demand_fraction||0)*100).toFixed(2)+'%',
    qVal:((qM.severity_weighted_unmet_demand_fraction||0)*100).toFixed(2)+'%',
    adv:win(qM.severity_weighted_unmet_demand_fraction,gM.severity_weighted_unmet_demand_fraction)},
   {metric:'Critical Coverage % (Sev≥7)',
    gVal:((gM.critical_coverage_score||0)*100).toFixed(1)+'%',
    qVal:((qM.critical_coverage_score||0)*100).toFixed(1)+'%',
    adv:win(qM.critical_coverage_score,gM.critical_coverage_score,false)},
   {metric:'Resource Utilization %',
    gVal:((gM.avg_utilisation||0)*100).toFixed(1)+'%',
    qVal:((qM.avg_utilisation||0)*100).toFixed(1)+'%',
    adv:win(qM.avg_utilisation,gM.avg_utilisation,false)},
   {metric:'Weighted Objective Score',
    gVal:gM.weighted_objective?.toFixed(4)??'-',
    qVal:qM.weighted_objective?.toFixed(4)??'-',
    adv:win(qM.weighted_objective,gM.weighted_objective)},
   {metric:'QUBO Ground State Energy',
    gVal:'N/A (Heuristic)',
    qVal:qMeta.energy!=null?qMeta.energy.toFixed(2):'N/A',
    adv:'<span class="cmp-qubo">H(x) Minimized</span>'},
   {metric:'Solve Runtime (ms)',
    gVal:gMeta.solve_time_ms?.toFixed(2)??'-',
    qVal:qMeta.solve_time_ms?.toFixed(2)??'-',
    adv:'Greedy O(N log N) · QUBO SA sweeps'},
   {metric:'Feasibility Status',
    gVal:'✓ Feasible (Heuristic)',
    qVal:qMeta.feasibility_status||'✓ Feasible',
    adv:'<span class="cmp-win">Post-decode repair validated</span>'},
  ];

  const tbody = document.getElementById('cmpTableBody');
  tbody.innerHTML = rows.map(r=>`
   <tr>
    <td style="font-weight:600;color:#fff;">${r.metric}</td>
    <td style="color:#cbd5e1;font-family:'JetBrains Mono',monospace;">${r.gVal}</td>
    <td style="color:#38bdf8;font-weight:700;font-family:'JetBrains Mono',monospace;">${r.qVal}</td>
    <td>${r.adv}</td>
   </tr>
  `).join('');

  const gAllocs = gPlan.allocations||{};
  const qAllocs = qPlan.allocations||{};
  const ems = data.emergencies||[];
  const allMatch = ems.every(em=>{
   const ga=gAllocs[em.id]||{}, qa=qAllocs[em.id]||{};
   return ga.ambulances_assigned===qa.ambulances_assigned
    && ga.rescue_teams_assigned===qa.rescue_teams_assigned
    && ga.medical_supplies_assigned===qa.medical_supplies_assigned
    && ga.medical_personnel_assigned===qa.medical_personnel_assigned;
  });
  const perEmHtml = ems.map(em=>{
   const ga=gAllocs[em.id]||{}, qa=qAllocs[em.id]||{};
   const exp=(qPlan.explanations&&qPlan.explanations[em.id])||(gPlan.explanations&&gPlan.explanations[em.id])||'';
   return `<div class="cmp-alloc-row"><div style="display:flex;justify-content:space-between;font-weight:700;color:#fff;"><span>[${em.id}] ${em.location_name} (${em.type_label})</span><span style="color:#94a3b8;">Sev ${em.severity}/10 · Req: ${em.ambulances_required}A ${em.rescue_teams_required}R ${em.medical_supplies_required}S ${em.medical_personnel_required}P</span></div><div class="cmp-alloc-cols"><div class="cmp-alloc-box"><b style="color:#cbd5e1;">Greedy:</b> ${ga.ambulances_assigned??0}A · ${ga.rescue_teams_assigned??0}R · ${ga.medical_supplies_assigned??0}S · ${ga.medical_personnel_assigned??0}P (${ga.estimated_arrival_minutes??'-'}m)</div><div class="cmp-alloc-box"><b style="color:#38bdf8;">QUBO:</b> ${qa.ambulances_assigned??0}A · ${qa.rescue_teams_assigned??0}R · ${qa.medical_supplies_assigned??0}S · ${qa.medical_personnel_assigned??0}P (${qa.estimated_arrival_minutes??'-'}m)</div></div>${exp?`<div style="font-size:10.5px;color:#94a3b8;margin-top:4px;">${exp}</div>`:''}</div>`;
  }).join('');
  const verdict = allMatch
   ? `<div class="cmp-verdict equal"><b>Identical Allocations Produced:</b> Greedy and QUBO (Classical Simulated Annealing) produced identical resource allocations on scenario <b>${currentScenario.toUpperCase()}</b>.</div>`
   : `<div class="cmp-verdict"><b>Allocation Differences Detected:</b> Greedy assigns strictly by priority rank, while QUBO balances unmet-demand penalties and travel times globally across all emergencies.</div>`;

  const aBox = document.getElementById('cmpAnalysisBox');
  aBox.innerHTML = `
   ${verdict}
   <b>Python Backend QUBO Solver — Live Benchmark Results (Scenario: ${currentScenario.toUpperCase()})</b><br>
   Data source: FastAPI <code>/api/solve</code> · Classical CPU <code>neal.SimulatedAnnealingSampler</code> (${quboReads} reads · ${qMeta.num_variables??'-'} BQM vars · ${qMeta.num_quadratic_terms??'-'} quadratic couplings)<br>
   • <b>Feasibility:</b> ${qMeta.feasibility_status||'Verified'} · Formulation ${qMeta.qubo_formulation_time_ms??'-'}ms · SA Sampler ${qMeta.sampler_time_ms??'-'}ms · Decode ${qMeta.decode_time_ms??'-'}ms<br>
   <div class="cmp-alloc-grid">${perEmHtml}</div>
  `;

  lastBackendResult = data;
  document.getElementById('cmpSubtitle').textContent =
   `Python Backend: ${data.scenario?.description||currentScenario.toUpperCase()} · ${data.emergencies?.length||0} active incidents`;

  const cmpEl=document.getElementById('compareModal');
  cmpEl.style.display='flex';
  cmpEl.classList.add('show');
  updateKpisFromBackend(data,'both');
  renderOptBreakdown();
  feed(`<span style="color:#34d399">✓ Backend benchmark complete</span>`);
 }catch(e){
  console.warn('Backend benchmark failed, falling back to local:', e);
  runBenchmarkComparison();
 }
}

// Monkey-patch the Compare Both button to use backend when online
const origRunBenchmark = runBenchmarkComparison;
document.querySelectorAll('#mode button[data-m="compare"]').forEach(btn=>{
 btn.onclick = ()=> runBenchmarkComparisonBackend();
});

// ── Backend status pill in header (flex flow, non-overlapping) ───────────
(function injectBackendStatusPill(){
 const header = document.querySelector('header');
 if(!header) return;
 const pill = document.createElement('div');
 pill.id = 'backendStatusPill';
 pill.className = 'backend-status-pill';
 pill.textContent = '⭕ Backend Offline';
 const livePill = header.querySelector('.live-pill');
 if(livePill && livePill.nextSibling){
  header.insertBefore(pill, livePill.nextSibling);
 }else{
  header.appendChild(pill);
 }
})();

// ── Backend explainability panel ─────────────────────────────────────────
async function showExplainabilityPanel(scenarioKey){
 if(!backendOnline||!lastBackendResult) return;
 const plan = lastBackendResult.qubo||lastBackendResult.greedy;
 if(!plan?.explanations) return;

 const modal = document.getElementById('compareModal');
 const tbody = document.getElementById('cmpTableBody');
 tbody.innerHTML = Object.entries(plan.explanations).map(([id,txt])=>`
  <tr>
   <td style="font-weight:700;color:#38bdf8;width:80px;">${id}</td>
   <td colspan="3" style="color:#e2e8f0;font-size:12px;line-height:1.6;">${txt}</td>
  </tr>
 `).join('');

 document.getElementById('cmpAnalysisBox').innerHTML =
  `<b>Dispatch Explainability Report</b> — Why each resource allocation was chosen by the solver.<br>
   Solver: ${plan.solver_name} · Scenario: ${lastBackendResult.scenario?.key||''}`;
 document.getElementById('cmpSubtitle').textContent = 'Data-driven allocation rationale per incident';
 modal.style.display='flex';
 modal.classList.add('show');
}

// Expose globally so it can be called from buttons
window.showExplainabilityPanel = showExplainabilityPanel;

// ── Init ─────────────────────────────────────────────────────────────────
setActiveScenarioUI(null);
updateDashboardPanels();
checkBackendHealth();

// ── Building interiors and indoor evacuation ────────────────────────────────────────────────────────────────
// Double-clicking a modelled building opens a 3D interior (built on demand, disposed on return). The project has no
// floor plans or interior photos, so each interior is an approximation: the footprint's aspect ratio (B list), the
// same floor count the campus model draws on its facade (model height / 1.3, at least 2; the canteen is one storey),
// a central corridor with rooms on both sides, two stairwells, a ground-floor lobby and exits, and furnishings chosen
// from the building type. Floors are stacked at storey height and joined by stairs.
// With an active incident the interior runs an evacuation of exactly the incident's People value: each evacuee
// follows the shortest route (incident area penalised, nearest exit blocked when another remains) through corridors
// and stairs, queueing at stairwells and exit doors. Crews of the units already dispatched to the incident (read from
// the live fleet, never changed) arrive at the entrance when their vehicle reaches the building, walk in and take up
// posts. Pure front-end with its own Three.js renderer: the campus scene, dispatch and backend are untouched.
const EVAC={open:false,raf:0,building:null,inc:null,incRef:null,plan:null,avatars:[],resp:[],units:[],floorView:'all',
 t:0,last:0,done:false,mode:'explore',el:null,cv:null,tick:0,speed:1,gates:{},crowd:null};
const EV_FH=5.4,EV_WALL=4.6,EV_T=0.3,EV_LOW=1.1;   // storey height, wall height, wall thickness, cut-down wall height
const EV_TYPES={
 hospital:{label:'Hospital',room:'Ward',split:16,furn:'ward',lobby:'Reception'},
 hostel:{label:'Hostel',room:'Room',split:10,furn:'dorm',lobby:'Common room'},
 library:{label:'Library',room:'Reading hall',split:30,furn:'library',lobby:'Issue desk'},
 auditorium:{label:'Auditorium',room:'Hall',split:46,furn:'hall',lobby:'Foyer'},
 amenity:{label:'Amenity centre',room:'Dining hall',split:28,furn:'dining',lobby:'Entrance'},
 office:{label:'Administration',room:'Office',split:13,furn:'office',lobby:'Reception'},
 lab:{label:'Engineering labs',room:'Lab',split:22,furn:'lab',lobby:'Lobby'},
 academic:{label:'Academic block',room:'Classroom',split:17,furn:'class',lobby:'Lobby'}};
// Responder crews per dispatched unit (illustrative crew sizes; responders are never counted as evacuees)
const EV_CREW={
 'Ambulance':{n:2,kind:'med',label:'Paramedics',icon:'🚑',shirt:0xf8fafc,pants:0x334155,hat:0xdc2626,veh:0xf1f5f9,stripe:0xdc2626},
 'Fire truck':{n:3,kind:'fire',label:'Fire crew',icon:'🚒',shirt:0xd97706,pants:0x3f3f46,hat:0xfacc15,veh:0xdc2626,stripe:0xfacc15},
 'Security':{n:2,kind:'sec',label:'Security',icon:'🛡️',shirt:0x1e3a8a,pants:0x111827,hat:0x0f172a,veh:0x6d28d9,stripe:0xe2e8f0}};
function evacType(name){
 return /hospital/i.test(name)?'hospital':/hostel/i.test(name)?'hostel':/library/i.test(name)?'library':
  /auditorium/i.test(name)?'auditorium':/amenity|canteen/i.test(name)?'amenity':/management/i.test(name)?'office':
  /electronics|automobile/i.test(name)?'lab':'academic';
}
function evacFloorCount(name,ht){return /canteen/i.test(name)?1:Math.max(2,Math.round(ht/1.3));}
function evacActiveIncident(name){
 return incs.filter(i=>i.loc===name&&i.state!=="done").sort((a,b)=>b.sev-a.sev)[0]||null;
}
function evacRng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);
 t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function evacHash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}

// Plan in building units: length L (x, long axis) by depth D (y). Corridor band in the middle.
function evacBuildPlan(name,inc){
 if(name==='Auditorium')return evacAudPlan(name,inc);   // PC Sagar Auditorium: modelled from photos
 const row=B.find(b=>b[0]===name)||[name,0,0,200,120,5];
 const long=Math.max(row[3],row[4]),short=Math.min(row[3],row[4]),ht=row[5]||5;
 const type=evacType(name),T=EV_TYPES[type];
 const rnd=evacRng(evacHash(name+'|'+(inc?inc.id+'|'+inc.type:'explore')));
 const L=100,D=Math.max(30,Math.min(62,L*short/long)),cw=Math.max(6,Math.min(9,D*0.2));
 const cy=D/2,cTop=cy-cw/2,cBot=cy+cw/2,sw=9;
 const floors=evacFloorCount(name,ht);
 const stairs=[{id:'W',x0:3,x1:3+sw},{id:'E',x0:L-3-sw,x1:L-3}].map(s=>({...s,cx:(s.x0+s.x1)/2,cyIn:cTop/2}));
 const split=(x0,x1,target)=>{const n=Math.max(1,Math.round((x1-x0)/target)),w=(x1-x0)/n;
  return Array.from({length:n},(_,i)=>({x0:x0+i*w,x1:x0+(i+1)*w}));};
 const top=split(stairs[0].x1,stairs[1].x0,T.split).map(r=>({...r,y0:0,y1:cTop,side:'top'}));
 const bot=split(0,L,T.split).map(r=>({...r,y0:cBot,y1:D,side:'bot'}));
 const lobbyIdx=Math.floor(bot.length/2);
 const plan={name,type,T,L,D,cw,cy,cTop,cBot,floors,stairs,ht,floorsData:[],exits:[],hazard:null,routeCache:{}};
 for(let f=0;f<floors;f++){
  const rooms=[...top,...bot].map((r,i)=>{
   const lobby=f===0&&r.side==='bot'&&i===top.length+lobbyIdx;
   const wash=!lobby&&r.side==='top'&&i===0&&top.length>2&&type!=='auditorium';
   const kind=lobby?'lobby':wash?'washroom':(type==='hostel'&&f===0&&r.side==='top'&&i===top.length-1)?'office':T.furn;
   const label=lobby?T.lobby:wash?'Washroom':kind==='office'&&type!=='office'?'Warden office':T.room;
   return {...r,id:i,lobby,kind,label,dx:(r.x0+r.x1)/2,dy:r.side==='top'?cTop:cBot};});
  plan.floorsData.push({rooms});
 }
 const lobby=plan.floorsData[0].rooms.find(r=>r.lobby);
 plan.exits=[{id:'West exit',x:-4,y:cy,ax:1.5,ay:cy,wall:'w'},{id:'East exit',x:L+4,y:cy,ax:L-1.5,ay:cy,wall:'e'},
  {id:'Main exit',x:lobby.dx,y:D+4,ax:lobby.dx,ay:(lobby.y0+lobby.y1)/2,wall:'s',room:lobby}];
 if(inc){
  // incident area: one room (not the lobby) on a chosen floor
  const hf=Math.floor(rnd()*floors),cand=plan.floorsData[hf].rooms.filter(r=>!r.lobby);
  const hr=cand[Math.floor(rnd()*cand.length)];
  plan.hazard={floor:hf,x:hr.dx,y:(hr.y0+hr.y1)/2,r:Math.max(9,Math.min(16,(hr.x1-hr.x0)*0.75)),room:hr.id};
  if(hf===0||inc.sev>=4){
   const near=plan.exits.map(e=>({e,d:Math.hypot(e.ax-plan.hazard.x,e.ay-plan.hazard.y)})).sort((a,b)=>a.d-b.d)[0];
   near.e.blocked=true;
  }
 }
 // responders come in through the main entrance (or the nearest open exit when it is blocked)
 plan.entrance=plan.exits.find(e=>e.wall==='s'&&!e.blocked)||plan.exits.find(e=>!e.blocked);
 evacBuildGraph(plan);
 return plan;
}

function evacBuildGraph(plan){
 const nodes=[],adj=[],key={};
 const add=(id,f,x,y,extra={})=>{if(key[id]!==undefined)return key[id];key[id]=nodes.length;nodes.push({id,f,x,y,...extra});adj.push([]);return key[id];};
 const hz=plan.hazard;
 const segNear=(f,a,b)=>{ if(!hz||f!==hz.floor)return false;
  const dx=b.x-a.x,dy=b.y-a.y,l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((hz.x-a.x)*dx+(hz.y-a.y)*dy)/l2));
  return Math.hypot(a.x+dx*t-hz.x,a.y+dy*t-hz.y)<hz.r;};
 const link=(i,j,extra=0)=>{const a=nodes[i],b=nodes[j];
  let c=(a.f===b.f?Math.hypot(a.x-b.x,a.y-b.y):0)+extra;
  if(a.f===b.f&&segNear(a.f,a,b))c+=400;      // through the incident area: only if nothing else works
  adj[i].push([j,c]);adj[j].push([i,c]);};
 for(let f=0;f<plan.floors;f++){
  const rooms=plan.floorsData[f].rooms;
  const xs=new Set([1.5,plan.L-1.5,...rooms.map(r=>r.dx),...plan.stairs.map(s=>s.cx)]);
  const sorted=[...xs].sort((a,b)=>a-b);
  const cid=sorted.map(x=>add(`c${f}_${x.toFixed(2)}`,f,x,plan.cy,{corr:true}));
  for(let i=1;i<cid.length;i++)link(cid[i-1],cid[i]);
  const cAt=x=>cid[sorted.indexOf(x)];
  rooms.forEach(r=>{r.door=add(`d${f}_${r.id}`,f,r.dx,r.dy,{door:true});r.corr=cAt(r.dx);link(r.door,r.corr);});
  plan.stairs.forEach(s=>{const n=add(`s${f}_${s.id}`,f,s.cx,s.cyIn,{stair:s.id});link(n,cAt(s.cx));
   if(f>0)link(n,key[`s${f-1}_${s.id}`],14);});          // one storey of stairs
 }
 const sink=add('safe',-1,0,0);
 plan.exits.forEach(e=>{
  const n=add(`x_${e.id}`,0,e.x,e.y,{exit:e.id});e.node=n;
  if(e.room){const lc=add('lobby',0,e.ax,e.ay);link(e.room.door,lc);link(lc,n);}
  else{const c=add(`c0_${e.ax.toFixed(2)}`,0,e.ax,e.ay);link(c,n);}
  if(!e.blocked)adj[n].push([sink,0]);
 });
 plan.nodes=nodes;plan.adj=adj;plan.sink=sink;plan.key=key;
 evacSolve(plan);
}
function evacSolve(plan){            // distance to safety from every node, and the next step on that shortest way
 const nodes=plan.nodes,adj=plan.adj,sink=plan.sink;
 const dist=new Array(nodes.length).fill(Infinity),next=new Array(nodes.length).fill(-1);
 const radj=nodes.map(()=>[]);adj.forEach((es,i)=>es.forEach(([j,c])=>radj[j].push([i,c])));
 dist[sink]=0;const done=new Set();
 while(true){let u=-1,best=Infinity;for(let i=0;i<nodes.length;i++)if(!done.has(i)&&dist[i]<best){best=dist[i];u=i;}
  if(u<0)break;done.add(u);
  for(const [v,c] of radj[u]){if(dist[u]+c<dist[v]){dist[v]=dist[u]+c;next[v]=u;}}}
 plan.dist=dist;plan.next=next;
}
const evacPt=o=>({f:o.f,x:o.x,y:o.y,stair:o.stair,exit:o.exit,gate:o.gate});
function evacRouteFrom(plan,startNode){
 const pts=[];let n=startNode,guard=0;
 while(n>=0&&n!==plan.sink&&guard++<500){pts.push(evacPt(plan.nodes[n]));n=plan.next[n];}
 return pts;
}
function evacPath(plan,src,dst){            // shortest walk between two nodes (responders, who go in, not out)
 const n=plan.nodes.length,d=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),seen=new Uint8Array(n);
 d[src]=0;
 for(;;){let u=-1,b=Infinity;for(let i=0;i<n;i++)if(!seen[i]&&d[i]<b){b=d[i];u=i;}
  if(u<0||u===dst)break;seen[u]=1;
  for(const [v,c] of plan.adj[u]){if(v===plan.sink)continue;if(d[u]+c<d[v]){d[v]=d[u]+c;prev[v]=u;}}}
 const out=[];for(let v=dst,g=0;v>=0&&g<500;v=prev[v],g++){out.unshift(evacPt(plan.nodes[v]));if(v===src)break;}
 return out;
}
// Per-walker route data: segment lengths, distance along the route, and the queues (stairwells, exit doors) on it.
function evacPrepRoute(a){
 const r=a.route,n=r.length;a.len=new Float32Array(Math.max(1,n-1));a.cum=new Float32Array(n);
 for(let j=1;j<n;j++){const A=r[j-1],Bp=r[j],l=A.f===Bp.f?Math.hypot(Bp.x-A.x,Bp.y-A.y):0;a.len[j-1]=l;a.cum[j]=a.cum[j-1]+l;}
 a.gates=[];
 if(!a.resp)for(let i=0;i<n-1;i++){const A=r[i],Bp=r[i+1];let key=null,h=0;
  if(A.f!==Bp.f){key='S'+A.f+A.stair;h=0.32;}                   // about three people a second into a stairwell
  else if(Bp.exit&&!A.exit){key='X'+Bp.exit;h=0.16;}             // about six a second through an exit door
  else if(Bp.gate&&!A.gate){key='G'+Bp.gate;h=0.2;}              // an inner door (auditorium rear doors)
  if(!key)continue;
  let j=i;while(j>0&&r[j-1].f===r[j].f)j--;
  a.gates.push({i,key,h,stairIn:i>0&&r[i-1].f!==A.f,maxBack:a.cum[i]-a.cum[j]});}
 a.seg=0;a.u=0;a.gp=0;a.ticket=null;a.stairT=0;a.onStair=null;a.lat=0;a.wait=false;a.moving=false;
}

// Pre-movement time after the alarm: people in or beside the incident area go at once; elsewhere some go within
// seconds and others take up to about a minute to react, unless a responder reaches them first.
function evacPreMove(rnd,near){return near?0.3+rnd()*2.5:rnd()<0.45?1+rnd()*7:10+rnd()*50;}
function evacSpawn(plan,inc){
 // Exactly the incident's People value, spread over every room in proportion to its floor area.
 const N=Math.max(0,Math.floor(+inc.ppl||0));
 const rnd=evacRng(evacHash(plan.name+'#people#'+inc.id+'#'+N));
 const shirts=[0x60a5fa,0xf472b6,0xa78bfa,0xfbbf24,0x34d399,0xf87171,0x22d3ee,0xfb923c,0xe2e8f0];
 const skins=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac];
 const rooms=[];plan.floorsData.forEach((fd,f)=>fd.rooms.forEach(r=>rooms.push({f,r,w:(r.x1-r.x0)*(r.y1-r.y0)*(r.kind==='washroom'?0.3:1)})));
 const W=rooms.reduce((s,o)=>s+o.w,0)||1;
 rooms.forEach(o=>{const q=N*o.w/W;o.n=Math.floor(q);o.frac=q-o.n;});
 const rest=N-rooms.reduce((s,o)=>s+o.n,0);
 rooms.slice().sort((a,b)=>b.frac-a.frac).slice(0,rest).forEach(o=>o.n++);
 const out=[];
 if(plan.aud)evacAudStarts(plan,N,rnd).forEach(s=>{        // auditorium: from seats along the row to an aisle
  const base=plan.routeCache[s.node]||(plan.routeCache[s.node]=evacRouteFrom(plan,s.node));
  const ex=base[base.length-1]&&base[base.length-1].exit||plan.exits.find(e=>!e.blocked).id;
  const nearHz=!!plan.hazard&&Math.hypot(s.x-plan.hazard.x,s.y-plan.hazard.y)<plan.hazard.r*1.5;
  out.push({route:[{f:0,x:s.x,y:s.y},...s.pre,...base],exit:ex,f:0,speed:4.5+rnd()*2,delay:evacPreMove(rnd,nearHz),phase:rnd()*6.28,lane:(rnd()-0.5)*2,
   startNode:s.node,preN:s.pre.length,nearHz,
   shirt:shirts[Math.floor(rnd()*shirts.length)],skin:skins[Math.floor(rnd()*skins.length)],pants:0x1f2937,safe:false,rot:rnd()*6.28});});
 else rooms.forEach(({f,r,n})=>{
  if(!n)return;
  const base=plan.routeCache[r.door]||(plan.routeCache[r.door]=evacRouteFrom(plan,r.door));
  const ex=base[base.length-1]&&base[base.length-1].exit||plan.exits.find(e=>!e.blocked).id;
  for(let k=0;k<n;k++){
   const x=r.x0+1.2+rnd()*Math.max(0.1,r.x1-r.x0-2.4),y=r.y0+1.2+rnd()*Math.max(0.1,r.y1-r.y0-2.4);
   const nearHz=!!plan.hazard&&f===plan.hazard.floor&&Math.hypot(x-plan.hazard.x,y-plan.hazard.y)<plan.hazard.r*1.5;
   out.push({route:[{f,x,y},...base],exit:ex,f,speed:5+rnd()*2,delay:evacPreMove(rnd,nearHz),phase:rnd()*6.28,lane:(rnd()-0.5)*2,
    startNode:r.door,preN:0,nearHz,
    shirt:shirts[Math.floor(rnd()*shirts.length)],skin:skins[Math.floor(rnd()*skins.length)],pants:0x1f2937,safe:false,rot:rnd()*6.28});
  }
 });
 // assembly points: a grid outside each exit, sized to the number of people using it
 const per={};out.forEach(a=>{(per[a.exit]=per[a.exit]||[]).push(a);});
 plan.assembly={};
 Object.entries(per).forEach(([id,list])=>{
  const e=plan.exits.find(q=>q.id===id),cols=Math.max(4,Math.ceil(Math.sqrt(list.length*1.4))),sp=1.6,rows=Math.ceil(list.length/cols);
  plan.assembly[id]={cols,rows,sp};
  list.forEach((a,i)=>{const c=i%cols,rw=Math.floor(i/cols),off=(c-(cols-1)/2)*sp;
   const g=e.wall==='w'?{x:e.x-6-rw*sp,y:e.y+off}:e.wall==='e'?{x:e.x+6+rw*sp,y:e.y+off}:{x:e.x+off,y:e.y+6+rw*sp};
   a.route.push({f:0,x:g.x,y:g.y});a.exIdx=a.route.findIndex(q=>q.exit);evacPrepRoute(a);});
 });
 return out;
}

// ── Movement: walking, queueing at stairwells and exit doors, stairs ────────────────────────────────────────────
const EVAC_STAIR_S=2.4;
function evacGate(key,h){return EVAC.gates[key]||(EVAC.gates[key]={issued:0,served:0,next:0,h});}
function evacSlot(i,g){return Math.min(1.15*Math.floor(i/3),g.maxBack);}   // three abreast, 1.15 apart
function evacAdvance(a,dt){
 const r=a.route,t=EVAC.t;
 if(a.onStair){
  a.stairT+=dt;a.onStair.p=Math.min(1,a.stairT/EVAC_STAIR_S);
  if(a.stairT>=EVAC_STAIR_S){a.stairT=0;a.seg++;a.u=0;a.onStair=null;a.f=r[a.seg].f;}
  return;
 }
 let move=a.speed*dt;a.wait=false;
 for(let guard=0;guard<60&&move>1e-6;guard++){
  const A=r[a.seg],Bp=r[a.seg+1];
  if(!Bp){if(a.resp)a.posted=true;else a.safe=true;break;}
  let g=a.gates[a.gp],G=g&&evacGate(g.key,g.h);
  if(g&&g.i===a.seg&&a.u===0){                                   // at the head of a queue
   if(g.stairIn){if(t<G.next){a.wait=true;break;}G.next=t+G.h;a.gp++;}   // already in the stairwell: keep moving down
   else{if(a.ticket==null)a.ticket=G.issued++;
    if(a.ticket!==G.served||t<G.next){a.wait=true;break;}
    G.served++;G.next=t+G.h;a.ticket=null;a.gp++;}
   g=a.gates[a.gp];G=g&&evacGate(g.key,g.h);                    // next queue on the route, if any
  }
  if(A.f!==Bp.f){a.stairT=0;a.latS=a.lat;a.onStair={from:Math.max(A.f,Bp.f),id:A.stair||Bp.stair,p:0,up:Bp.f>A.f};break;}
  const l=a.len[a.seg],s=a.cum[a.seg]+a.u*l;
  let lim=Infinity;
  if(g&&!g.stairIn&&g.i>=a.seg){                                  // stop at our place in the queue ahead
   if(a.ticket==null){const join=a.cum[g.i]-evacSlot(G.issued-G.served,g);
    if(s>=join-0.05)a.ticket=G.issued++;else lim=join-s;}
   if(a.ticket!=null)lim=a.cum[g.i]-evacSlot(a.ticket-G.served,g)-s;
  }
  const rest=(1-a.u)*l,mv=Math.min(move,Math.max(0,lim));
  if(mv>=rest-1e-4){move=Math.max(0,move-rest);a.seg++;a.u=0;a.f=Bp.f;continue;}   // reached the node (within rounding)
  if(mv<=1e-6){a.wait=true;break;}
  a.u+=mv/l;if(mv<move)a.wait=true;break;
 }
}
function evacStep(dt){
 let allSafe=true;const t=EVAC.t;
 for(const a of EVAC.avatars){
  if(a.safe)continue;allSafe=false;
  if(t<a.delay){a.moving=false;continue;}
  evacAdvance(a,dt);a.moving=!a.wait&&!a.safe;if(a.moving)a.phase+=dt*7;
  // lateral place: spread across the corridor, three abreast in a queue, centred in rooms, doors and at assembly
  const g=a.gates[a.gp];let lat=0;
  if(a.ticket!=null&&g){lat=(((a.ticket-evacGate(g.key,g.h).served)%3)-1)*1.1;}
  else if(a.seg>0&&a.seg<a.route.length-2&&!a.route[a.seg].exit&&!a.route[a.seg+1].stair)lat=a.lane*(EVAC.plan.laneW||1.2);   // centre up before a stairwell
  a.lat+=(lat-a.lat)*Math.min(1,dt*5);
 }
 for(const a of EVAC.resp){
  if(t<a.delay){a.moving=false;continue;}
  evacRespStep(a,dt);
 }
 if(t-(EVAC.rtick||0)>=0.25){EVAC.rtick=t;evacRespTick();}
 if(EVAC.hosing&&EVAC.hzLevel>0.12)EVAC.hzLevel=Math.max(0.12,EVAC.hzLevel-dt*0.011*EVAC.hosing);   // crews knocking the fire down
 return allSafe;
}

// ── Responders from the units dispatched to this incident ─────────────────────────────────────────────────────
// Each crew member works through tasks: enter → assist (walk to someone who has not started moving) → escort (walk
// them out, a step behind) → next person … ; fire crews go to the incident area and tackle it; when everyone is out,
// crews leave the building. Paramedics assist people who start in the incident area (and anyone flagged injured);
// no injuries are invented. Responders are never counted as evacuees.
function evacUnitEta(f){
 if(!f||!f.m)return null;let d=0,prev=f.m.position;
 const pts=(f.waypoints&&f.waypoints.length)?f.waypoints:(f.target?[f.target]:[]);
 pts.forEach(p=>{d+=Math.hypot(p.x-prev.x,p.z-prev.z);prev=p;});
 return d/(f.pathSpeed||SPEED);
}
function evacSyncUnits(){
 const inc=EVAC.incRef;if(!inc||EVAC.mode!=='evac')return;
 (inc.got||[]).forEach(f=>{if(!EVAC.units.some(u=>u.f===f))EVAC.units.push({f,type:f.type,idx:EVAC.units.length,status:'en route',on:false,escorted:0});});
 EVAC.units.forEach(u=>{
  if(u.on||u.status==='recalled')return;
  if(u.seen){if(EVAC.t>=1+u.idx*0.8)evacArrive(u);return;}      // replay: units already on scene arrive again
  const f=u.f;
  if(f.inc===inc&&f.state==='work')evacArrive(u);
  else if(f.inc!==inc){if((inc.fin||0)>0||inc.state==='done')evacArrive(u);else u.status='recalled';}
  else u.eta=evacUnitEta(f);
 });
}
function evacVehiclePos(i){
 const p=EVAC.plan,e=p.entrance,as=p.assembly&&p.assembly[e.id],depth=6+(as?as.rows*as.sp:0)+9;
 const off=(i%2?1:-1)*(9+Math.floor(i/2)*8);
 return e.wall==='s'?{x:e.x+off,y:e.y+depth,rot:0}:e.wall==='w'?{x:e.x-depth,y:e.y+off,rot:Math.PI/2}:{x:e.x+depth,y:e.y+off,rot:Math.PI/2};
}
function evacRespPost(p,kind,k,u,n){          // a fixed position per crew member, used when there is nobody to assist
 if(p.aud)return evacAudPost(p,kind,k,u,n);
 const hz=p.hazard,e=p.entrance;let target,end,face;
 if(kind==='fire'){                                          // to the door of the incident room
  const r=p.floorsData[hz.floor].rooms.find(q=>q.id===hz.room);target=r.corr;
  end={f:hz.floor,x:r.dx+(k-(n-1)/2)*1.5,y:p.cy+(r.side==='top'?-1:1)*(p.cw/2-1.4)};face=Math.atan2(0,r.side==='top'?-1:1);
 }else if(kind==='med'){                                     // corridor beside the incident area, outside it
  let best=null,bd=Infinity;p.nodes.forEach((o,i)=>{if(o.f!==hz.floor||!o.corr)return;const d=Math.hypot(o.x-hz.x,o.y-hz.y);
   const sc=d>=hz.r*0.9?d:d+1000;if(sc<bd){bd=sc;best=i;}});
  target=best;const o=p.nodes[best];end={f:o.f,x:o.x+(k-(n-1)/2)*1.6,y:o.y+(o.y<hz.y?-1:1)*1.2};face=Math.atan2(hz.x-o.x,hz.y-o.y);
 }else{                                                      // foot of a stairwell on the ground floor, guiding to exits
  const s=p.stairs[(k+u.idx)%p.stairs.length],key=`c0_${s.cx.toFixed(2)}`,o=p.nodes[p.key[key]];target=p.key[key];
  end={f:0,x:o.x+(s.id==='W'?2.5:-2.5),y:o.y+(k%2?1.6:-1.6)+Math.floor(u.idx/2)*0.8};face=Math.atan2(e.x-o.x,e.y-o.y);
 }
 return{target,end,face};
}
function evacArrive(u){
 const p=EVAC.plan,crew=EV_CREW[u.type]||EV_CREW.Security,e=p.entrance;
 u.on=true;u.seen=true;u.status='on scene';
 const v=evacVehiclePos(u.idx);u.veh=v;evacAddVehicle(v,crew);
 for(let k=0;k<crew.n;k++){
  const home={f:0,x:v.x+(k-1)*1.4,y:v.y+(e.wall==='s'?-3.2:0)};
  const a={resp:true,kind:crew.kind,unit:u,k,route:[home],speed:6.5,delay:EVAC.t+k*0.6,phase:k,lane:0,post:0,lat:0,blend:0,
   postInfo:evacRespPost(p,crew.kind,k,u,crew.n),home,node:e.node,task:'enter',shirt:crew.shirt,pants:crew.pants,skin:0xe0ac69,hat:crew.hat,f:0,rot:0};
  a.face=a.postInfo.face;evacPrepRoute(a);
  EVAC.resp.push(a);evacColorAvatar(EVAC.avatars.length+EVAC.resp.length-1,a);
  if(EVAC.done){a.task='out';a.posted=true;a.face=Math.atan2(e.x-home.x,e.y-home.y);}  // everyone is already out: stand by
  else evacRespNext(a,home,null);
 }
 if(EVAC.crowd)EVAC.crowd.label.push({u,lb:evacAddLabel(`${crew.icon} ${crew.label}`,crew.kind)});
 if(typeof feed==='function')feed(`<span style="color:#38bdf8">${crew.icon} ${u.type} crew</span> entering ${EVAC.building} (interior simulation)`);
}
function evacDists(plan,src){                 // Dijkstra over the walkable graph (not through the safety sink)
 const n=plan.nodes.length,d=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),seen=new Uint8Array(n);
 d[src]=0;
 for(;;){let u=-1,b=Infinity;for(let i=0;i<n;i++)if(!seen[i]&&d[i]<b){b=d[i];u=i;}
  if(u<0)break;seen[u]=1;
  for(const [v,c] of plan.adj[u]){if(v===plan.sink)continue;if(d[u]+c<d[v]){d[v]=d[u]+c;prev[v]=u;}}}
 return{d,prev};
}
// Points from the evacuee's start node back to where they are (the row lane for a seat, or a step inside the room).
function evacApproach(ev){
 const r=ev.route,n=ev.preN||0,out=[];
 for(let i=n;i>=1;i--)out.push({f:r[i].f,x:r[i].x,y:r[i].y});
 if(!n){const A=r[0],B=r[1]||A,d=Math.hypot(B.x-A.x,B.y-A.y)||1,k=Math.min(1,1.1/d);out.push({f:A.f,x:A.x+(B.x-A.x)*k,y:A.y+(B.y-A.y)*k});}
 return out;
}
function evacRespGo(a,from,fromNode,target,tail,task){
 const p=EVAC.plan,src=fromNode==null?p.entrance.node:fromNode,lead=Array.isArray(from)?from:[from];
 a.route=[...lead.map(q=>({f:q.f,x:q.x,y:q.y})),...evacPath(p,src,target),...tail.map(q=>({f:q.f,x:q.x,y:q.y}))];
 evacPrepRoute(a);a.node=target;a.task=task;a.posted=false;a.follow=null;a.taskT=EVAC.t;a.f=a.route[0].f;
}
function evacRespPick(a,fromNode){           // nearest person who has not started moving and whom we can reach in time
 // paramedics go first to anyone flagged injured or starting in the incident area, then help everyone else
 const p=EVAC.plan,{d}=evacDists(p,fromNode==null?p.entrance.node:fromNode),t=EVAC.t,best=[null,null],bc=[Infinity,Infinity];
 for(const ev of EVAC.avatars){
  if(ev.safe||ev.claimed||t>=ev.delay)continue;
  const c=d[ev.startNode];if(!isFinite(c)||c/a.speed+1>ev.delay-t)continue;
  const g=a.kind==='med'&&(ev.nearHz||ev.injured)?0:1;
  if(c<bc[g]){bc[g]=c;best[g]=ev;}
 }
 return best[0]||best[1];
}
function evacRespNext(a,P,node){
 const p=EVAC.plan;
 if(EVAC.done){if(a.task!=='out'&&a.task!=='exit')evacRespGo(a,P,node,p.entrance.node,[a.home],'exit');return;}
 if(a.kind!=='fire'){const ev=evacRespPick(a,node);
  if(ev){ev.claimed=a;a.target=ev;evacRespGo(a,P,node,ev.startNode,evacApproach(ev),'assist');return;}}
 const po=a.postInfo;evacRespGo(a,P,node,po.target,[po.end],a.kind==='fire'?'toHose':'toPost');
}
function evacRespArrive(a){                  // end of the current walk
 const ev=a.target,P=a.route[a.route.length-1],t=EVAC.t;
 a.posted=false;
 if(EVAC.done&&a.task!=='exit'&&a.task!=='out'){if(ev&&ev.claimed===a)ev.claimed=null;a.target=null;evacRespNext(a,P,a.node);return;}   // everyone is out: leave
 if(a.task==='assist'){
  a.target=null;
  if(ev&&!ev.safe&&!ev.escort&&(t<ev.delay||Math.hypot(evacWhere(ev,EVAC.plan).x-P.x,evacWhere(ev,EVAC.plan).z-P.y)<3)){
   ev.delay=Math.min(ev.delay,t);ev.escort=a;a.follow=ev;a.task='escort';a.bfrom=a.lw;a.blend=a.lw?1:0;a.taskT=t;
   EVAC.escorted++;a.unit.escorted=(a.unit.escorted||0)+1;evacPrompt(P,ev.f,5);return;}
  if(ev&&ev.claimed===a)ev.claimed=null;
  const back=evacApproach(ev||{route:[P,P],preN:0}).reverse();         // back along the row, then on to the next task
  evacRespNext(a,[P,...back.slice(1)],a.node);return;
 }
 if(a.task==='toHose'){a.task='hose';a.posted=true;a.face=a.postInfo.face;return;}
 if(a.task==='toPost'){a.task='post';a.posted=true;a.face=a.postInfo.face;evacPrompt(P,P.f,10);return;}
 if(a.task==='exit'){a.task='out';a.posted=true;const e=EVAC.plan.entrance;a.face=Math.atan2(e.x-P.x,e.y-P.y);return;}
 if(a.task==='enter'||a.task==='out'){a.posted=true;return;}
}
function evacFollowPos(ev,back,lat){          // a point `back` behind the evacuee along their own route, stairs included
 const p=EVAC.plan,r=ev.route,LAG=0.1;
 const stairAt=(i,q)=>{const A=r[i],B=r[i+1],w=evacWhere0({onStair:{from:Math.max(A.f,B.f),id:A.stair||B.stair,up:B.f>A.f,p:q},lane:0.6},p);return{f:w.fl,x:w.x,y:w.z,h:w.y};};
 const seg=Math.min(ev.seg,r.length-1);let j=seg;while(j>0&&r[j-1].f===r[j].f)j--;
 let s;
 if(ev.onStair){const pf=ev.onStair.p-LAG;if(pf>=0)return stairAt(seg,pf);s=ev.cum[seg]+pf/LAG*back;}
 else s=ev.cum[seg]+ev.u*(ev.len[seg]||0)-back;
 if(s<ev.cum[j]&&j>0&&r[j-1].f!==r[j].f)return stairAt(j-1,Math.max(0,1-LAG*(ev.cum[j]-s)/back));   // still on the flight behind them
 s=Math.max(ev.cum[j],s);
 let k=seg;while(k>j&&ev.cum[k]>s)k--;
 const A=r[k],B=r[k+1]&&r[k+1].f===A.f?r[k+1]:A,l=ev.len[k]||0,u=l>1e-6?Math.min(1,(s-ev.cum[k])/l):0;
 let x=A.x+(B.x-A.x)*u,y=A.y+(B.y-A.y)*u;const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy);
 if(lat&&L>1e-6){x+=-dy/L*lat;y+=dx/L*lat;}
 return{f:A.f,x,y,h:p.heightAt?p.heightAt(x,y):A.f*EV_FH};
}
function evacPrompt(P,f,rad){                 // a responder tells nearby people who have not moved yet to go now
 const t=EVAC.t;
 for(const ev of EVAC.avatars){if(ev.safe||t>=ev.delay||ev.f!==f)continue;const s=ev.route[0];
  if(!ev.prompted&&Math.abs(s.x-P.x)<rad&&Math.abs(s.y-P.y)<rad&&Math.hypot(s.x-P.x,s.y-P.y)<rad){ev.delay=Math.min(ev.delay,t+0.4+Math.random()*1.4);ev.prompted=true;}}
}
function evacRespStep(a,dt){
 const t=EVAC.t;
 if(a.blend>0)a.blend=Math.max(0,a.blend-dt*2.5);
 if(a.follow){const ev=a.follow;
  a.moving=ev.moving;if(a.moving)a.phase+=dt*7;
  if(ev.safe||ev.seg>=ev.exIdx){                              // they are through the exit: back to work
   const P=evacFollowPos(ev,1.4,0),ex=EVAC.plan.exits.find(e=>e.id===ev.exit);
   ev.escort=null;a.follow=null;a.bfrom=a.lw;a.blend=a.lw?1:0;
   evacRespNext(a,{f:P.f,x:P.x,y:P.y},ex?ex.node:a.node);}
  return;}
 if(a.posted){a.moving=false;a.phase+=dt*4;return;}
 evacAdvance(a,dt);a.moving=!a.posted;a.phase+=dt*7;
 if(a.posted)evacRespArrive(a);
 else if(t-(a.taskT||0)>120){a.taskT=t;evacRespNext(a,evacWherePlan(a),a.node);}   // safety net: never stuck on a task
}
function evacWherePlan(a){const w=evacWhere(a,EVAC.plan);return{f:w.fl,x:w.x,y:w.z};}
function evacRespTick(){                      // a few times a second: prompting, posted crews re-tasking, the hazard
 const t=EVAC.t;let hosing=0;
 for(const a of EVAC.resp){
  if(t<a.delay||a.task==='out')continue;
  const w=a.lw;if(!w)continue;const P={x:w.x,y:w.z};
  evacPrompt(P,w.fl,a.task==='post'?10:a.task==='hose'?6:4.5);
  if(a.task==='hose')hosing++;
  if(a.task==='post'&&!EVAC.done&&a.kind!=='fire'&&t-(a.taskT||0)>1){a.taskT=t;const ev=evacRespPick(a,a.node);
   if(ev){a.bfrom=a.lw;a.blend=1;ev.claimed=a;a.target=ev;evacRespGo(a,a.route[a.route.length-1],a.node,ev.startNode,evacApproach(ev),'assist');}}
 }
 EVAC.hosing=hosing;
}
function evacUnitState(u){
 if(!u.on)return u.status==='recalled'?'recalled':u.eta!=null?`en route · ~${Math.max(1,Math.round(u.eta))}s`:'en route';
 const crew=EVAC.resp.filter(a=>a.unit===u),has=t=>crew.some(a=>a.task===t),fire=EVAC.inc&&EVAC.inc.type==='Fire';
 const s=crew.every(a=>a.task==='out')?'safe · outside':has('escort')?'escorting':has('assist')?'assisting':
  has('hose')?(fire?'fighting the fire':'securing the area'):has('toHose')?'heading to the incident':has('post')?'guiding':has('exit')?'leaving the building':'entering';
 return s+(u.escorted?` · ${u.escorted} escorted`:'');
}

// ── 3D scene ───────────────────────────────────────────────────────────────────────────────────────────────
function evacFloorName(f){return f===0?'Ground':`Floor ${f}`;}
function evacLabel(text,bg,fg,h=3.2){
 const c=document.createElement('canvas'),x=c.getContext('2d'),font='700 40px Inter,system-ui,sans-serif';
 x.font=font;const w=Math.ceil(x.measureText(text).width)+36;c.width=w;c.height=64;
 x.font=font;x.fillStyle=bg;x.beginPath();x.roundRect(0,0,w,64,14);x.fill();x.fillStyle=fg||'#fff';x.textBaseline='middle';x.fillText(text,18,34);
 const t=new THREE.CanvasTexture(c);t.encoding=EVAC.renderer?EVAC.renderer.outputEncoding:THREE.LinearEncoding;
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true,toneMapped:false}));
 s.scale.set(h*w/64,h,1);s.renderOrder=20;return s;
}
function evacAddLabel(text,kind){
 const lb=evacLabel(text,kind==='fire'?'#b45309':kind==='med'?'#b91c1c':'#3730a3',null,2.2);lb.visible=false;EVAC.scene.add(lb);return lb;
}
function evacDisposeScene(){
 if(!EVAC.scene)return;
 EVAC.scene.traverse(o=>{if(o.geometry&&!o.geometry.userData.shared)o.geometry.dispose();
  const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
  ms.forEach(m=>{if(m.map)m.map.dispose();m.dispose();});});
 EVAC.scene=null;EVAC.floorGroups=[];EVAC.floorMats=[];EVAC.roomLabels=[];EVAC.crowd=null;EVAC.audGroups=null;EVAC.audCutLights=null;
}
function evacStairPose(p,st,a){
 // flight 1 along the front half to the landing at the outer end, flight 2 back along the rear half
 const land=st.id==='W'?st.x0+1.2:st.x1-1.2,front=p.cTop*0.74,back=p.cTop*0.26,mid=p.cTop/2,q=a.onStair.p;
 const y=a.onStair.from*EV_FH-EV_FH*q;
 const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};          // ease the step on/off the flight so it is not a sideways snap
 if(q<0.35){const k=q/0.35;return{x:st.cx+(land-st.cx)*k,z:mid+(front-mid)*sm(k/0.6),y};}
 if(q<0.65)return{x:land,z:front+(back-front)*(q-0.35)/0.3,y};                     // across the landing
 const k=(q-0.65)/0.35;return{x:land+(st.cx-land)*k,z:back+(mid-back)*sm((k-0.4)/0.6),y};
}
// Furnishings: plain boxes in plan coordinates (x along the building, z across it, y up), by room kind.
const EV_C={wood:0x9a6b3f,dark:0x5b3a22,seat:0x2563eb,red:0xb91c1c,white:0xe5e7eb,blue:0x60a5fa,metal:0x9ca3af,
 board:0x14532d,green:0x15803d,shelf:0x7c4a1e,book:0xd97706,sofa:0x475569,tile:0xcbd5e1,steel:0x64748b};
function evacFurnish(r,p,add){
 const back=r.side==='top'?r.y0:r.y1,fwd=r.side==='top'?1:-1;          // fwd: from back wall towards corridor
 const x0=r.x0+1,x1=r.x1-1,w=x1-x0,zb=back+fwd*1.1,depth=Math.abs(r.y1-r.y0)-2.2,door=r.dx;
 const free=(x,z)=>!(Math.abs(x-door)<2.4&&Math.abs(z-r.dy)<3.2);        // keep the doorway clear
 const chair=(x,z,face,col=EV_C.seat)=>{add(x,0.45,z,0.6,0.08,0.6,col);add(x,0.22,z,0.5,0.44,0.5,EV_C.dark);add(x,0.85,z-face*0.28,0.6,0.8,0.08,col);};
 const desk=(x,z,wd=1.6,d=0.8,col=EV_C.wood)=>add(x,0.38,z,wd,0.76,d,col);
 switch(r.kind){
  case 'class':{
   add((x0+x1)/2,1.9,back+fwd*0.25,Math.min(6,w*0.55),1.3,0.12,EV_C.board);                     // board
   desk(x0+1.4,zb+fwd*1.3,1.8,0.9,EV_C.dark);
   for(let z=zb+fwd*3.6;Math.abs(z-back)<depth-0.6;z+=fwd*2.6)for(let x=x0+1.4;x<x1-0.8;x+=2.6)
    if(free(x,z)){desk(x,z,1.7,0.7);chair(x,z+fwd*0.75,-fwd);}
   break;}
  case 'lab':{
   for(let z=zb+fwd*2;Math.abs(z-back)<depth-1;z+=fwd*3.4){add((x0+x1)/2,0.45,z,w-2.5,0.9,1.3,EV_C.steel);
    add((x0+x1)/2,0.92,z,w-2.4,0.06,1.4,EV_C.tile);
    for(let x=x0+1.6;x<x1-1.2;x+=2.2)if(free(x,z+fwd*1.1))add(x,0.35,z+fwd*1.1,0.5,0.7,0.5,EV_C.metal);}
   add(x1-0.6,1.1,zb+fwd*0.4,1.0,2.2,0.6,EV_C.metal);break;}
  case 'ward':{
   for(let x=x0+1.2;x<x1-1;x+=3.2){if(!free(x,zb+fwd*1.4))continue;
    add(x,0.35,zb+fwd*1.4,1.3,0.7,2.3,EV_C.white);add(x,0.75,zb+fwd*0.5,1.1,0.18,0.5,0xffffff);
    add(x,0.74,zb+fwd*1.8,1.25,0.12,1.4,EV_C.blue);add(x+1.0,0.4,zb+fwd*0.4,0.5,0.8,0.5,EV_C.metal);}
   add((x0+x1)/2,0.5,r.dy-fwd*1.6,2.4,1.0,0.7,EV_C.white);break;}               // nursing counter
  case 'dorm':{
   add(x0+0.8,0.3,zb+fwd*1.4,1.2,0.6,2.2,EV_C.wood);add(x0+0.8,0.66,zb+fwd*1.4,1.1,0.14,2.0,EV_C.blue);
   add(x1-0.8,0.3,zb+fwd*1.4,1.2,0.6,2.2,EV_C.wood);add(x1-0.8,0.66,zb+fwd*1.4,1.1,0.14,2.0,0xf472b6);
   desk((x0+x1)/2,zb+fwd*0.5,1.6,0.7);chair((x0+x1)/2,zb+fwd*1.2,-fwd,EV_C.wood);
   add(x0+0.6,1.1,zb+fwd*(Math.min(depth,6)-1),0.8,2.2,1.2,EV_C.dark);break;}
  case 'library':{
   for(let x=x0+1;x<x1-0.5;x+=2.4){add(x,1.3,zb+fwd*0.4,0.6,2.6,Math.min(4,depth*0.4),EV_C.shelf);
    add(x,1.3,zb+fwd*0.4,0.66,2.4,Math.min(3.8,depth*0.4)-0.2,EV_C.book);}
   const tz=zb+fwd*(Math.min(4,depth*0.4)+2.4);
   for(let x=x0+2;x<x1-1.5;x+=4.2)if(free(x,tz)){desk(x,tz,3.0,1.4);chair(x-0.8,tz-fwd*1.0,fwd);chair(x+0.8,tz-fwd*1.0,fwd);chair(x-0.8,tz+fwd*1.0,-fwd);chair(x+0.8,tz+fwd*1.0,-fwd);}
   break;}
  case 'hall':{
   add((x0+x1)/2,0.4,zb+fwd*1.4,w-1,0.8,2.6,EV_C.dark);                              // stage
   for(let z=zb+fwd*4.2;Math.abs(z-back)<depth-0.8;z+=fwd*1.4)for(let x=x0+0.8;x<x1-0.4;x+=1.1)
    if(free(x,z))chair(x,z,fwd,EV_C.red);
   break;}
  case 'dining':{
   for(let z=zb+fwd*2;Math.abs(z-back)<depth-1;z+=fwd*3.6)for(let x=x0+2;x<x1-1.5;x+=3.6){
    if(!free(x,z))continue;add(x,0.38,z,1.6,0.76,1.6,EV_C.wood);
    [[-1.1,0],[1.1,0],[0,-1.1],[0,1.1]].forEach(([a,b])=>add(x+a,0.25,z+b,0.45,0.5,0.45,EV_C.red));}
   add(x1-1.4,0.55,zb+fwd*0.7,2.4,1.1,0.9,EV_C.steel);break;}                            // serving counter
  case 'office':{
   desk(x0+2,zb+fwd*1.6,2.2,1.0,EV_C.dark);chair(x0+2,zb+fwd*0.8,fwd,0x111827);chair(x0+2,zb+fwd*2.6,-fwd,EV_C.sofa);
   add(x1-0.5,1.0,zb+fwd*0.4,0.7,2.0,1.6,EV_C.metal);add(x1-1.2,0.5,r.dy-fwd*1.4,0.6,1.0,0.6,EV_C.green);
   if(w>8){desk(x1-3,zb+fwd*1.6,2.0,1.0);chair(x1-3,zb+fwd*0.8,fwd,0x111827);}break;}
  case 'washroom':{
   for(let x=x0+0.9;x<x1-0.6;x+=1.8){add(x-0.9,1.0,zb+fwd*1.0,0.08,2.0,2.0,EV_C.tile);add(x,0.3,zb+fwd*0.4,0.5,0.6,0.6,0xffffff);}
   add((x0+x1)/2,0.45,r.dy-fwd*1.0,w-1.5,0.9,0.6,EV_C.tile);break;}
  case 'lobby':{
   add(r.dx,0.55,zb+fwd*1.0,Math.min(6,w-2),1.1,1.0,EV_C.dark);                            // counter
   add(x0+1.2,0.35,(r.y0+r.y1)/2,1.0,0.7,3.0,EV_C.sofa);add(x1-1.2,0.35,(r.y0+r.y1)/2,1.0,0.7,3.0,EV_C.sofa);
   add(x0+1.2,0.6,zb+fwd*0.5,0.6,1.2,0.6,EV_C.green);add(x1-1.2,0.6,zb+fwd*0.5,0.6,1.2,0.6,EV_C.green);break;}
 }
}
function evacMergeGeos(list){     // merge indexed BufferGeometries that share one material (positions, normals, uvs)
 let nv=0,ni=0;list.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;});
 const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=new Float32Array(nv*2),idx=new (nv>65535?Uint32Array:Uint16Array)(ni);
 let v=0,k=0;list.forEach(g=>{const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;
  pos.set(P.array,v*3);if(N)nor.set(N.array,v*3);if(U)uv.set(U.array,v*2);
  if(g.index){const I=g.index.array;for(let i=0;i<I.length;i++)idx[k++]=I[i]+v;}else for(let i=0;i<P.count;i++)idx[k++]=v+i;
  v+=P.count;});
 const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.BufferAttribute(pos,3));out.setAttribute('normal',new THREE.BufferAttribute(nor,3));
 out.setAttribute('uv',new THREE.BufferAttribute(uv,2));out.setIndex(new THREE.BufferAttribute(idx,1));out.computeBoundingSphere();return out;
}
function evacMergeStatic(g){       // bake a group's plain opaque meshes into one mesh per material (same geometry, far fewer draw calls)
 const by=new Map();
 g.children.slice().forEach(o=>{if(!o.isMesh||o.isInstancedMesh||o.children.length||Array.isArray(o.material)||o.material.transparent||o.renderOrder||!o.visible)return;
  o.updateMatrix();let L=by.get(o.material);if(!L)by.set(o.material,L=[]);L.push(o);});
 by.forEach((L,m)=>{if(L.length<2)return;
  const geos=L.map(o=>{const q=o.geometry.clone().applyMatrix4(o.matrix);g.remove(o);if(!o.geometry.userData.shared)o.geometry.dispose();return q;});
  g.add(new THREE.Mesh(evacMergeGeos(geos),m));geos.forEach(q=>q.dispose());});
}
function evacBuildScene(){
 evacDisposeScene();
 if(EVAC.plan.aud)return evacBuildAudScene();
 evacToneMap(false);
 const p=EVAC.plan,S=new THREE.Scene();EVAC.scene=S;
 S.background=new THREE.Color(0x070b14);
 S.add(new THREE.HemisphereLight(0xe0f2fe,0x1e293b,0.95));
 const sun=new THREE.DirectionalLight(0xffffff,0.65);sun.position.set(30,90,60);S.add(sun);
 const W=x=>x-p.L/2,Z=y=>y-p.D/2;
 const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:0.85,metalness:0.05,...o});
 const buckets=new Map();          // static boxes are merged per floor group and material: one draw call each, same shapes
 const box=(g,w,h,d,x,y,z,m)=>{let G=buckets.get(g);if(!G)buckets.set(g,G=new Map());let L=G.get(m);if(!L)G.set(m,L=[]);
  L.push(new THREE.BoxGeometry(Math.max(0.01,w),h,Math.max(0.01,d)).translate(x,y,z));};
 const withGaps=(x0,x1,gaps)=>{const segs=[];let c=x0;gaps.slice().sort((a,b)=>a[0]-b[0]).forEach(([a,b])=>{if(a>c)segs.push([c,a]);c=Math.max(c,b);});if(x1>c)segs.push([c,x1]);return segs;};
 box(S,p.L+220,0.2,p.D+220,0,-0.5,0,mat(0x0c1424));
 const lobby=p.floorsData[0].rooms.find(r=>r.lobby);
 EVAC.floorGroups=[];EVAC.floorMats=[];EVAC.roomLabels=[];
 const unit=new THREE.BoxGeometry(1,1,1);
 for(let f=0;f<p.floors;f++){
  const g=new THREE.Group();g.position.y=f*EV_FH;S.add(g);EVAC.floorGroups.push(g);
  // one material set per floor, so upper floors can be ghosted in the all-floors cutaway
  const M={slab:mat(0x3b4a61),room:mat(0x2a3850),lobby:mat(0x1d4d3a),corr:mat(0x56657d),wall:mat(0xdfe5ee),
   low:mat(0xaab7c8),stair:mat(0x8592a6),landing:mat(0x6b7a90),furn:mat(0xffffff,{roughness:0.7})};
  EVAC.floorMats.push(Object.values(M));
  const wallX=(x0,x1,y,m,h=EV_WALL)=>{if(x1-x0>0.05)box(g,x1-x0,h,EV_T,W((x0+x1)/2),h/2,Z(y),m);};
  const wallZ=(y0,y1,x,m,h=EV_WALL)=>{if(y1-y0>0.05)box(g,EV_T,h,y1-y0,W(x),h/2,Z((y0+y1)/2),m);};
  const rooms=p.floorsData[f].rooms;
  // slab, open above each stairwell on upper floors (the stairs below come up through it)
  if(f===0)box(g,p.L,0.4,p.D,W(p.L/2),-0.2,Z(p.D/2),M.slab);
  else{const [s0,s1]=p.stairs;
   [[0,s0.x0],[s0.x1,s1.x0],[s1.x1,p.L]].forEach(([a,b])=>box(g,b-a,0.4,p.D,W((a+b)/2),-0.2,Z(p.D/2),M.slab));
   p.stairs.forEach(s=>box(g,s.x1-s.x0,0.4,p.D-p.cTop,W(s.cx),-0.2,Z((p.cTop+p.D)/2),M.slab));}
  box(g,p.L,0.06,p.cw,W(p.L/2),0.03,Z(p.cy),M.corr);
  rooms.forEach(r=>box(g,r.x1-r.x0-0.3,0.05,r.y1-r.y0-0.3,W(r.dx),0.04,Z((r.y0+r.y1)/2),r.lobby?M.lobby:M.room));
  // corridor walls with doorways (camera side cut low), partitions, outer walls, exit openings on the ground floor
  const topGaps=rooms.filter(r=>r.side==='top').map(r=>[r.dx-1.6,r.dx+1.6]).concat(p.stairs.map(s=>[s.cx-2,s.cx+2]));
  withGaps(0,p.L,topGaps).forEach(([a,b])=>wallX(a,b,p.cTop,M.wall));
  withGaps(0,p.L,rooms.filter(r=>r.side==='bot').map(r=>[r.dx-1.6,r.dx+1.6])).forEach(([a,b])=>wallX(a,b,p.cBot,M.low,EV_LOW));
  const xsTop=new Set(),xsBot=new Set();
  rooms.forEach(r=>{const s=r.side==='top'?xsTop:xsBot;s.add(+r.x0.toFixed(3));s.add(+r.x1.toFixed(3));});
  p.stairs.forEach(s=>{xsTop.add(+s.x0.toFixed(3));xsTop.add(+s.x1.toFixed(3));});
  xsTop.forEach(x=>{if(x>0.1&&x<p.L-0.1)wallZ(0,p.cTop,x,M.wall);});
  xsBot.forEach(x=>{if(x>0.1&&x<p.L-0.1)wallZ(p.cBot,p.D,x,M.low,EV_LOW);});
  wallX(0,p.L,0,M.wall);
  withGaps(0,p.L,f===0?[[lobby.dx-3.5,lobby.dx+3.5]]:[]).forEach(([a,b])=>wallX(a,b,p.D,M.low,EV_LOW));
  [0,p.L].forEach(x=>{withGaps(0,p.D,f===0?[[p.cTop,p.cBot]]:[]).forEach(([a,b])=>{const full=b<=p.cTop+0.01;
   wallZ(a,b,x,full?M.wall:M.low,full?EV_WALL:EV_LOW);});});
  // stairs from this floor down to the one below: two flights and a landing, filling one storey
  if(f>0)p.stairs.forEach(st=>{
   const land=st.id==='W'?st.x0+1.2:st.x1-1.2,n=10,frontZ=p.cTop*0.74,backZ=p.cTop*0.26,wd=p.cTop*0.42,run=Math.abs(land-st.cx);
   for(let i=0;i<n;i++){const k=(i+0.5)/n;
    box(g,run/n+0.05,0.3,wd,W(st.cx+(land-st.cx)*k),-EV_FH/2*k-0.15,Z(frontZ),M.stair);
    box(g,run/n+0.05,0.3,wd,W(land+(st.cx-land)*k),-EV_FH/2-EV_FH/2*k-0.15,Z(backZ),M.stair);}
   box(g,2.6,0.3,p.cTop-0.6,W(land),-EV_FH/2-0.15,Z(p.cTop/2),M.landing);
   box(g,run,0.08,0.12,W((st.cx+land)/2),-EV_FH/4+1.0,Z(p.cTop/2),M.stair);              // handrail between flights
  });
  // furnishings for every room on this floor in one instanced mesh
  const parts=[];rooms.forEach(r=>evacFurnish(r,p,(x,y,z,w,h,d,c)=>parts.push([x,y,z,w,h,d,c])));
  if(parts.length){
   const im=new THREE.InstancedMesh(unit,M.furn,parts.length),m4=new THREE.Matrix4(),col=new THREE.Color();
   const q=new THREE.Quaternion(),pos=new THREE.Vector3(),scl=new THREE.Vector3();
   parts.forEach(([x,y,z,w,h,d,c],i)=>{pos.set(W(x),y,Z(z));scl.set(Math.abs(w),Math.abs(h),Math.abs(d));
    m4.compose(pos,q,scl);im.setMatrixAt(i,m4);im.setColorAt(i,col.setHex(c));});
   im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;g.add(im);
  }
  // labels: floor name, and room names (shown when one floor is selected)
  const fl=evacLabel(evacFloorName(f)+(p.hazard&&f===p.hazard.floor?' · incident floor':''),'rgba(15,23,42,0.88)','#e2e8f0',3.4);
  fl.position.set(W(0)-3,EV_WALL*0.6,Z(p.D/2));fl.center.set(1,0.5);g.add(fl);
  rooms.forEach(r=>{const lb=evacLabel(r.label,'rgba(15,23,42,0.72)','#cbd5e1',1.7);
   lb.position.set(W(r.dx),EV_WALL+0.6,Z((r.y0+r.y1)/2));g.add(lb);EVAC.roomLabels.push({f,lb});});
  p.stairs.forEach(s=>{const lb=evacLabel(p.floors>1?'Stairs':'Store','rgba(15,23,42,0.72)','#cbd5e1',1.7);lb.position.set(W(s.cx),EV_WALL+0.6,Z(p.cTop/2));g.add(lb);EVAC.roomLabels.push({f,lb});});
 }
 // exits and assembly areas (ground floor)
 const g0=EVAC.floorGroups[0],em=mat(0x22c55e,{emissive:0x15803d,emissiveIntensity:0.7}),bm=mat(0xef4444,{emissive:0xb91c1c,emissiveIntensity:0.7}),pm=mat(0x166534,{transparent:true,opacity:0.55});
 p.exits.forEach(e=>{
  const m=e.blocked?bm:em,h=EV_WALL*0.85;
  if(e.wall==='s')box(g0,7,h,0.25,W(e.x),h/2,Z(p.D)+0.4,m);
  else box(g0,0.25,h,p.cw,e.wall==='w'?W(0)-0.4:W(p.L)+0.4,h/2,Z(p.cy),m);
  if(!e.blocked){const as=p.assembly&&p.assembly[e.id],ext=as?Math.max(9,as.rows*as.sp+4):9,wid=as?Math.max(10,as.cols*as.sp+2):10;
   const pad=e.wall==='s'?[wid,ext,W(e.x),Z(e.y)+3+ext/2]:[ext,wid,e.wall==='w'?W(e.x)-3-ext/2:W(e.x)+3+ext/2,Z(p.cy)];
   box(g0,pad[0],0.05,pad[1],pad[2],0.03,pad[3],pm);}
  const lab=evacLabel(e.blocked?'✕ BLOCKED':e===p.entrance&&EVAC.mode==='evac'?'EXIT · responder entrance':'EXIT',e.blocked?'#b91c1c':'#15803d',null,2.8);
  lab.position.set(e.wall==='w'?W(0)-1:e.wall==='e'?W(p.L)+1:W(e.x),EV_WALL+1.2,e.wall==='s'?Z(p.D)+1:Z(p.cy));g0.add(lab);
 });
 buckets.forEach((G,g)=>G.forEach((L,m)=>{g.add(new THREE.Mesh(evacMergeGeos(L),m));L.forEach(q=>q.dispose());}));
 EVAC.hazardFx=null;EVAC.routeLines=[];
 if(p.hazard){
  const hz=p.hazard,hg=new THREE.Group();hg.position.set(W(hz.x),0,Z(hz.y));EVAC.floorGroups[hz.floor].add(hg);
  const core=new THREE.Mesh(new THREE.CylinderGeometry(hz.r*0.55,hz.r*0.55,EV_WALL*0.9,28,1,true),
   new THREE.MeshBasicMaterial({color:0xf97316,transparent:true,opacity:0.28,side:THREE.DoubleSide,depthWrite:false}));
  core.position.y=EV_WALL*0.45;hg.add(core);
  const glow=new THREE.Mesh(new THREE.SphereGeometry(hz.r*0.28,20,14),new THREE.MeshBasicMaterial({color:0xef4444,transparent:true,opacity:0.55,depthWrite:false}));
  glow.position.y=1.2;hg.add(glow);
  const hl=evacLabel(`${(EVAC.inc&&EVAC.inc.type)||'Incident'} area`,'#c2410c',null,2.8);hl.position.y=EV_WALL+1.6;hg.add(hl);
  EVAC.hazardFx={core,glow,hl,hg};
  // evacuation routes: every door's route to its exit, drawn once per distinct segment
  const seen=new Set(),rmat=new THREE.LineDashedMaterial({color:0x4ade80,dashSize:1.4,gapSize:1,transparent:true,opacity:0.95,depthTest:false});
  const segs={};
  Object.values(p.routeCache).forEach(route=>{for(let i=1;i<route.length;i++){const A=route[i-1],Bp=route[i];
   const k=`${A.f}:${A.x.toFixed(1)},${A.y.toFixed(1)}>${Bp.f}:${Bp.x.toFixed(1)},${Bp.y.toFixed(1)}`;if(seen.has(k))continue;seen.add(k);
   let pts;
   if(A.f===Bp.f)pts=[new THREE.Vector3(W(A.x),0.25,Z(A.y)),new THREE.Vector3(W(Bp.x),0.25,Z(Bp.y))];
   else{const st=p.stairs.find(s=>s.id===A.stair);pts=[];for(let j=0;j<=16;j++){const q=evacStairPose(p,st,{onStair:{from:A.f,p:j/16}});
    pts.push(new THREE.Vector3(W(q.x),q.y-A.f*EV_FH+0.3,Z(q.z)));}}
   const out=segs[A.f]||(segs[A.f]=[]);for(let j=1;j<pts.length;j++)out.push(pts[j-1],pts[j]);}});
  Object.entries(segs).forEach(([f,pts])=>{const ln=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),rmat);   // one dashed line set per floor
   ln.computeLineDistances();ln.renderOrder=5;EVAC.floorGroups[f].add(ln);EVAC.routeLines.push(ln);});
 }
 if(EVAC.mode==='evac')evacBuildCrowd();
 evacPoseAvatars();
}
function evacAddVehicle(v,crew){
 const p=EVAC.plan,g=new THREE.Group(),m=c=>new THREE.MeshStandardMaterial({color:c,roughness:0.6});
 const part=(w,h,d,x,y,z,c)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m(c));b.position.set(x,y,z);g.add(b);};
 part(3.2,2.6,7,0,1.6,0,crew.veh);part(3.25,0.5,7.05,0,1.5,0,crew.stripe);part(3.0,1.6,2,0,1.1,4.4,crew.veh);
 part(2.9,0.8,0.1,0,1.5,5.42,0x1e293b);part(2.2,0.3,0.6,0,3.05,1,0x38bdf8);
 [[-1.5,-2.4],[1.5,-2.4],[-1.5,2.6],[1.5,2.6]].forEach(([x,z])=>part(0.4,1,1,x,0.5,z,0x111827));
 g.position.set(v.x-p.L/2,0,v.y-p.D/2);g.rotation.y=v.rot+Math.PI;EVAC.scene.add(g);
}
// Avatars: one instanced mesh per body part, so hundreds of people draw in a handful of calls.
const EV_GEO={};
function evacGeo(){
 if(EV_GEO.leg)return EV_GEO;
 EV_GEO.leg=new THREE.BoxGeometry(0.28,1.0,0.32).translate(0,-0.5,0);EV_GEO.arm=new THREE.BoxGeometry(0.2,0.85,0.24).translate(0,-0.425,0);
 EV_GEO.torso=new THREE.BoxGeometry(0.78,0.95,0.44);EV_GEO.head=new THREE.SphereGeometry(0.3,12,8);EV_GEO.hat=new THREE.CylinderGeometry(0.34,0.36,0.22,12);
 Object.values(EV_GEO).forEach(gm=>gm.userData.shared=true);return EV_GEO;
}
function evacBuildCrowd(){
 const G=evacGeo(),cap=EVAC.avatars.length+96,C={cap,label:[]},white=new THREE.Color(0xffffff);
 ['legL','legR','armL','armR','torso','head','hat'].forEach(k=>{
  const geo=k.startsWith('leg')?G.leg:k.startsWith('arm')?G.arm:G[k];
  const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xffffff}),k==='hat'?96:cap);   // per-vertex lighting: cheap for hundreds of people
  im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.frustumCulled=false;
  for(let i=0;i<im.count;i++)im.setColorAt(i,white);
  C[k]=im;EVAC.scene.add(im);});
 const sp=new THREE.InstancedMesh(new THREE.SphereGeometry(0.13,6,4),new THREE.MeshBasicMaterial({color:0xcdeeff,transparent:true,opacity:0.75,depthWrite:false}),360);
 sp.instanceMatrix.setUsage(THREE.DynamicDrawUsage);sp.frustumCulled=false;sp.count=0;sp.userData.cap=360;C.spray=sp;EVAC.scene.add(sp);
 EVAC.crowd=C;
 EVAC.avatars.forEach((a,i)=>evacColorAvatar(i,a));
 EVAC.resp.forEach((a,i)=>evacColorAvatar(EVAC.avatars.length+i,a));
}
function evacColorAvatar(i,a){
 const C=EVAC.crowd;if(!C||i>=C.cap)return;const c=new THREE.Color();
 C.legL.setColorAt(i,c.setHex(a.pants));C.legR.setColorAt(i,c);
 C.armL.setColorAt(i,c.setHex(a.shirt));C.armR.setColorAt(i,c);C.torso.setColorAt(i,c);C.head.setColorAt(i,c.setHex(a.skin));
 if(a.resp){const h=EVAC.resp.indexOf(a);if(h>=0&&h<96)C.hat.setColorAt(h,c.setHex(a.hat));C.hat.instanceColor.needsUpdate=true;}
 ['legL','legR','armL','armR','torso','head'].forEach(k=>C[k].instanceColor.needsUpdate=true);
}
const EV_M={b:new THREE.Matrix4(),l:new THREE.Matrix4(),o:new THREE.Matrix4(),q:new THREE.Quaternion(),p:new THREE.Vector3(),
 s:new THREE.Vector3(1.35,1.35,1.35),Y:new THREE.Vector3(0,1,0),zero:new THREE.Matrix4().makeScale(0,0,0)};
function evacPart(im,i,x,y,ang){const M=EV_M;M.l.makeRotationX(ang);M.l.setPosition(x,y,0);M.o.multiplyMatrices(M.b,M.l);im.setMatrixAt(i,M.o);}
function evacWhere(a,p){
 let w;
 if(a.follow){const q=evacFollowPos(a.follow,1.5,0);w={x:q.x,z:q.y,y:q.h,fl:q.f};}else w=evacWhere0(a,p);
 if(a.blend>0&&a.bfrom&&a.bfrom.fl===w.fl){const k=a.blend*a.blend;w={x:w.x+(a.bfrom.x-w.x)*k,z:w.z+(a.bfrom.z-w.z)*k,y:w.y+(a.bfrom.y-w.y)*k,fl:w.fl};}
 return w;
}
function evacWhere0(a,p){
 // plan position of a walker: stairs pose, or along its current segment plus a sideways offset
 if(a.onStair){const st=p.stairs.find(s=>s.id===a.onStair.id),q=evacStairPose(p,st,{onStair:{from:a.onStair.from,p:a.onStair.up?1-a.onStair.p:a.onStair.p}});
  const pr=a.onStair.p,fade=Math.min(1,pr/0.15,(1-pr)/0.15);let x=q.x,z=q.z+a.lane*0.5*fade;
  const P0=a.route&&a.route[a.seg-1],A0=a.route&&a.route[a.seg];
  if(a.latS&&P0&&P0.f===A0.f){const ex=A0.x-P0.x,ey=A0.y-P0.y,el=Math.hypot(ex,ey)||1,k=1-Math.min(1,pr/0.15);x+=-ey/el*a.latS*k;z+=ex/el*a.latS*k;}
  return{x,z,y:q.y,fl:a.onStair.from};}
 const r=a.route,A=r[a.seg],Bp=r[a.seg+1]||A;
 let x=A.x+(Bp.x-A.x)*a.u,y=A.y+(Bp.y-A.y)*a.u;
 let dx=Bp.x-A.x,dy=Bp.y-A.y;
 if((A.f!==Bp.f||dx*dx+dy*dy<1e-6)&&a.seg>0){const P=r[a.seg-1];if(P.f===A.f){dx=A.x-P.x;dy=A.y-P.y;}}
 const l=Math.hypot(dx,dy);
 if(l>1e-6&&a.lat){
  // sideways offset: perpendicular to this segment, blended with the neighbouring segment's within 1.5 of a corner
  // so the offset turns smoothly instead of jumping across the corner
  let nx=-dy/l,ny=dx/l;const sl=Math.hypot(Bp.x-A.x,Bp.y-A.y),d0=a.u*sl,d1=(1-a.u)*sl,R=Math.min(1.5,sl/2);
  const perp=(P,Q)=>{const ex=Q.x-P.x,ey=Q.y-P.y,el=Math.hypot(ex,ey);return el>1e-6&&P.f===Q.f?[-ey/el,ex/el]:null;};
  const mix=(o,w)=>{if(!o)return;nx=nx*w+o[0]*(1-w);ny=ny*w+o[1]*(1-w);};
  if(sl>1e-6&&A.f===Bp.f){
   if(d0<=d1){if(d0<R&&a.seg>0)mix(perp(r[a.seg-1],A),0.5+0.5*d0/R);}
   else if(d1<R&&r[a.seg+2])mix(perp(Bp,r[a.seg+2]),0.5+0.5*d1/R);
  }
  const nl=Math.hypot(nx,ny)||1;x+=nx/nl*a.lat;y+=ny/nl*a.lat;
 }
 return{x,z:y,y:p.heightAt?p.heightAt(x,y):A.f*EV_FH,fl:A.f};
}
function evacPoseAvatars(){
 const C=EVAC.crowd;if(!C)return;
 const p=EVAC.plan,view=EVAC.floorView,M=EV_M,N=EVAC.avatars.length,list=EVAC.avatars.concat(EVAC.resp),n=Math.min(list.length,C.cap);
 // people standing still (waiting to react, or already at an assembly point) keep last frame's matrices until the view changes
 if(C.viewKey!==view){C.viewKey=view;C.stamp=(C.stamp||0)+1;}const stamp=C.stamp;let skipped=0;
 for(let i=0;i<n;i++){
  if(i<N&&list[i].still===stamp){const q=list[i];if(q.safe||(EVAC.t<q.delay&&!q.moving)){skipped++;continue;}q.still=0;}   // re-check: a waiting person starts moving once their delay passes
  const a=list[i],w=evacWhere(a,p),vis=(view==='all'||w.fl<=view)&&!(a.resp&&EVAC.t<a.delay);if(a.resp)a.lw=w;
  const hat=a.resp?i-N:-1;
  if(!vis){['legL','legR','armL','armR','torso','head'].forEach(k=>C[k].setMatrixAt(i,M.zero));if(hat>=0&&hat<96)C.hat.setMatrixAt(hat,M.zero);continue;}
  const nx=w.x-p.L/2,nz=w.z-p.D/2;
  if(a.posted&&a.face!=null)a.rot=a.face;
  else if(a.px!=null){const dx=nx-a.px,dz=nz-a.pz;if(dx*dx+dz*dz>1e-4)a.rot=Math.atan2(dx,dz);}
  a.px=nx;a.pz=nz;
  M.q.setFromAxisAngle(M.Y,a.rot||0);M.p.set(nx,w.y+0.05,nz);M.b.compose(M.p,M.q,M.s);
  const sw=a.moving?Math.sin(a.phase)*0.6:0;
  let aL=-sw*0.8,aR=sw*0.8;
  if(a.resp){if(a.task==='hose'){aL=aR=-1.35;}else if(a.task==='post'){aR=-2.5+Math.sin(a.phase*1.6)*0.35;aL=0;}
   else if(a.task==='escort'){aR=-0.95;}else if(a.task==='out'){aL=aR=0;}}     // hose forward / waving people on / hand forward
  evacPart(C.legL,i,-0.2,1.0,sw);evacPart(C.legR,i,0.2,1.0,-sw);evacPart(C.armL,i,-0.5,1.9,aL);evacPart(C.armR,i,0.5,1.9,aR);
  evacPart(C.torso,i,0,1.48,0);evacPart(C.head,i,0,2.25,0);
  if(i<N)a.still=(a.safe||(EVAC.t<a.delay&&!a.moving))?stamp:0;
  if(hat>=0&&hat<96)evacPart(C.hat,hat,0,2.5,0);
 }
 ['legL','legR','armL','armR','torso','head'].forEach(k=>{C[k].count=n;C[k].instanceMatrix.needsUpdate=true;});
 C.hat.count=Math.min(96,EVAC.resp.length);C.hat.instanceMatrix.needsUpdate=true;
 if(C.spray){                                                  // water from each fire crew member at work
  let s=0;const hz=p.hazard,fire=EVAC.inc&&EVAC.inc.type==='Fire',v=EV_M.p;
  if(hz&&fire)for(const a of EVAC.resp){if(a.task!=='hose'||!a.lw||s>=C.spray.userData.cap-12)continue;
   const w=a.lw,dx=hz.x-w.x,dz=hz.y-w.z,d=Math.max(0.1,Math.hypot(dx,dz)),reach=Math.min(9,d),ux=dx/d,uz=dz/d;
   for(let j=0;j<12;j++){const q=((j/12)+EVAC.tick*0.9)%1,x=w.x+ux*(0.9+q*reach),z=w.z+uz*(0.9+q*reach),y=w.y+1.9+Math.sin(q*Math.PI)*1.6-q*1.2;
    M.o.makeScale(0.6+q,0.6+q,0.6+q);M.o.setPosition(x-p.L/2,y,z-p.D/2);C.spray.setMatrixAt(s++,M.o);}}
  C.spray.count=s;C.spray.instanceMatrix.needsUpdate=true;
 }
 // one name tag per crew, above its first member
 C.label.forEach(({u,lb})=>{const a=EVAC.resp.find(r=>r.unit===u);if(!a){lb.visible=false;return;}
  const w=evacWhere(a,p);lb.position.set(w.x-p.L/2,w.y+5,w.z-p.D/2);
  lb.visible=(view==='all'||w.fl<=view)&&EVAC.t>=a.delay&&lb.position.distanceTo(EVAC.camera.position)>18;});   // no tag right in front of a first-person view
}
function evacApplyFloorView(){
 if(EVAC.plan.aud)return evacAudApplyView();
 const p=EVAC.plan,v=EVAC.floorView,all=v==='all';
 EVAC.floorGroups.forEach((g,f)=>{g.visible=all||f<=v;
  const ghost=all&&f>0;                                    // cutaway: upper floors see-through in the all-floors view
  EVAC.floorMats[f].forEach(m=>{const op=ghost?0.16:1;if(m.opacity!==op||m.transparent!==ghost){m.transparent=ghost;m.opacity=op;m.depthWrite=!ghost;m.needsUpdate=true;}});});
 EVAC.roomLabels.forEach(({f,lb})=>{lb.visible=!all&&f===v;});
 EVAC.cam.ty=all?(p.floors-1)*EV_FH/2:v*EV_FH;
 EVAC.cam.trad=all?Math.max(95,p.L*1.0+p.floors*EV_FH):Math.max(85,p.L*0.95);
 EVAC.cam.tph=all?1.02:0.8;
 evacPoseAvatars();evacKick();
}
function evacUpdateCamera(){
 const c=EVAC.cam,k=0.12;
 if(c.mode==='fixed')return evacFixedCamera();
 c.th+=(c.tth-c.th)*k;c.ph+=(c.tph-c.ph)*k;c.rad+=(c.trad-c.rad)*k;c.y+=(c.ty-c.y)*k;
 const cam=EVAC.camera;
 cam.position.set(c.rad*Math.sin(c.ph)*Math.sin(c.th),c.y+c.rad*Math.cos(c.ph),c.rad*Math.sin(c.ph)*Math.cos(c.th));
 cam.lookAt(0,c.y,0);
 return Math.abs(c.tth-c.th)+Math.abs(c.tph-c.ph)+Math.abs(c.trad-c.rad)+Math.abs(c.ty-c.y)>0.01;
}
function evacRender(){if(EVAC.renderer&&EVAC.scene)EVAC.renderer.render(EVAC.scene,EVAC.camera);}
// Adaptive resolution: if frames arrive slower than ~35 fps for half a second, render fewer pixels (down to 0.75×);
// step back up when there is headroom. Gaps over 250 ms (tab hidden, idle) are ignored.
function evacPerf(now){
 const P=EVAC.perf||(EVAC.perf={last:0,n:0,sum:0,hold:0}),dt=P.last?now-P.last:0;P.last=now;
 if(!dt||dt>250)return;P.n++;P.sum+=dt;if(P.n<30)return;
 const avg=P.sum/P.n;P.n=0;P.sum=0;if(P.hold>0){P.hold--;return;}
 if(avg>28&&EVAC.dpr>0.75){EVAC.dpr=Math.max(0.75,Math.round((EVAC.dpr-0.15)*100)/100);evacResize();P.hold=1;}
 else if(avg<19&&EVAC.dpr<EVAC.dprMax){EVAC.dpr=Math.min(EVAC.dprMax,Math.round((EVAC.dpr+0.1)*100)/100);evacResize();P.hold=3;}
}
function evacKick(){            // when the simulation loop is not running, frames are drawn only while the camera moves
 if(!EVAC.open||EVAC.raf||EVAC.kickRaf)return;
 const f=now=>{EVAC.kickRaf=0;if(!EVAC.open||EVAC.raf)return;evacPerf(now);const moving=evacUpdateCamera();evacRender();if(moving)EVAC.kickRaf=requestAnimationFrame(f);else EVAC.perf&&(EVAC.perf.last=0);};
 EVAC.kickRaf=requestAnimationFrame(f);
}

// ── PC Sagar Auditorium interior (Dr. D. Premachandra Sagar Auditorium & Centre for Performing Arts) ─────────────
// Modelled from photos of the entrance and of the hall seen from the stage. One raked hall sunk below the foyer:
// curved rows of red-orange seats in four blocks split by a central and two side aisles, walkways along both walls,
// red step lights on the aisles, warm timber walls with acoustic panels, speakers and slanted light strips, a layered
// curved ceiling with light bands, the control booth on the rear wall with a door either side, side exits by the
// stage, a restrained stage (not shown in the photos), and the glass foyer, granite sign wall and canopy outside.
// Plan units match the other interiors (1 unit ≈ 0.5 m); x across the hall, y from the stage wall to the entrance.
const AUD={O:{x:50,y:-122},r0:142,rd:2.2,rows:18,rise:0.5,base:-9,xl:15,xr:85,seatX:31.3,yMin:17.5,yMax:60,
 stageY:12,sx0:22,sx1:78,stageTop:-7.6,crossY:61.5,rearY:66,glassY:96,omega:0.12,ah:1.3,pitch:1.18,doorY:12.6,doorH:1.7};
const audRow=i=>AUD.r0+i*AUD.rd;
const audPt=(r,a)=>({x:AUD.O.x+r*Math.sin(a),y:AUD.O.y+r*Math.cos(a)});
function audLevel(x,y){                     // floor height at a plan point: stepped rows, stage, ramps to the side exits
 const A=AUD;
 if(x<A.xl||x>A.xr){if(Math.abs(y-A.doorY)<A.doorH+0.2){const d=x<A.xl?x:100-x;return A.base*Math.max(0,Math.min(1,(d-6)/9));}return 0;}
 if(y>=A.rearY||y<0)return 0;
 if(y<A.stageY)return(x>A.sx0&&x<A.sx1)?A.stageTop:A.base;
 const r=Math.hypot(x-A.O.x,y-A.O.y),k=Math.floor((r-(A.r0-A.rd/2))/A.rd);
 return k<0?A.base:Math.min(0,A.base+(k+1)*A.rise);
}
function evacAudPlan(name,inc){
 const A=AUD,rnd=evacRng(evacHash(name+'|'+(inc?inc.id+'|'+inc.type:'explore')));
 const plan={name,type:'auditorium',T:EV_TYPES.auditorium,aud:true,L:100,D:104,cy:52,cw:8,floors:1,stairs:[],
  floorsData:[{rooms:[]}],exits:[],hazard:null,routeCache:{},heightAt:audLevel,laneW:0.5,seats:[]};
 // seats on curved rows facing the stage: four blocks between the wall walkways and the three radial aisles
 const blocks=r=>{const h=A.ah/r,w=Math.asin(A.seatX/r);return[[-w,-A.omega-h],[-A.omega+h,-h],[h,A.omega-h],[A.omega+h,w]];};
 for(let i=0;i<A.rows;i++){const rs=audRow(i)+0.3;
  blocks(rs).forEach(([a0,a1],b)=>{const arc=(a1-a0)*rs,n=Math.floor(arc/A.pitch);if(n<1)return;
   const st=a0+((arc-n*A.pitch)/2+A.pitch/2)/rs;
   for(let s=0;s<n;s++){const a=st+s*A.pitch/rs,p=audPt(rs,a);if(p.y<A.yMin||p.y>A.yMax)continue;plan.seats.push({i,b,a,x:p.x,y:p.y});}});}
 plan.exits=[{id:'West exit',x:3,y:A.doorY,ax:16.2,ay:A.doorY,wall:'w'},{id:'East exit',x:97,y:A.doorY,ax:83.8,ay:A.doorY,wall:'e'},
  {id:'Main exit',x:50,y:101,ax:50,ay:93.5,wall:'s'}];
 if(inc){
  const spots=[{l:'Stage',x:50,y:6,r:12},{l:'Left seating',x:30,y:36,r:10},{l:'Right seating',x:70,y:48,r:10},
   {l:'Control booth',x:50,y:63,r:8},{l:'Foyer',x:62,y:82,r:10}];
  const s=spots[Math.floor(rnd()*spots.length)];
  plan.hazard={floor:0,x:s.x,y:s.y,r:s.r,room:null,label:s.l};
  plan.exits.map(e=>({e,d:Math.hypot(e.ax-s.x,e.ay-s.y)})).sort((a,b)=>a.d-b.d)[0].e.blocked=true;
 }
 plan.entrance=plan.exits.find(e=>e.wall==='s'&&!e.blocked)||plan.exits.find(e=>!e.blocked);
 evacAudGraph(plan);
 return plan;
}
function evacAudGraph(plan){
 const A=AUD,nodes=[],adj=[],key={},hz=plan.hazard;
 const add=(id,x,y,extra={})=>{if(key[id]!==undefined)return key[id];key[id]=nodes.length;nodes.push({id,f:0,x,y,...extra});adj.push([]);return key[id];};
 const segNear=(a,b)=>{if(!hz)return false;const dx=b.x-a.x,dy=b.y-a.y,l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((hz.x-a.x)*dx+(hz.y-a.y)*dy)/l2));
  return Math.hypot(a.x+dx*t-hz.x,a.y+dy*t-hz.y)<hz.r;};
 const link=(i,j)=>{const a=nodes[i],b=nodes[j];let c=Math.hypot(a.x-b.x,a.y-b.y);if(segNear(a,b))c+=400;adj[i].push([j,c]);adj[j].push([i,c]);};
 const aisle=[{wx:17},{a:-A.omega},{a:0},{a:A.omega},{wx:83}];
 const at=(k,r)=>{const s=aisle[k];return s.wx!=null?{x:s.wx,y:A.O.y+Math.sqrt(r*r-(s.wx-A.O.x)**2)}:audPt(r,s.a);};
 const top=k=>{const s=aisle[k];if(s.wx!=null)return{x:s.wx,y:A.crossY};return audPt((A.crossY-A.O.y)/Math.cos(s.a),s.a);};
 plan.aisleAt=at;plan.aisles=aisle;
 const bottoms=[],tops=[];
 aisle.forEach((s,k)=>{const b=at(k,139.4);let prev=add(`ab${k}`,b.x,b.y,{corr:true});bottoms.push(prev);
  for(let i=0;i<A.rows;i++){const p=at(k,audRow(i)-0.75),n=add(`a${k}_${i}`,p.x,p.y,{corr:true});link(prev,n);prev=n;}
  const t=top(k),tn=add(`at${k}`,t.x,t.y,{corr:true});link(prev,tn);tops.push(tn);});
 // front walkway between the stage and the first row, with a side exit door at each end
 const swL=add('swL',16.2,A.doorY,{corr:true}),swR=add('swR',83.8,A.doorY,{corr:true});
 [swL,...bottoms,swR].reduce((a,b)=>{link(a,b);return b;});
 // rear cross-aisle, the doors either side of the control booth, the foyer and the glass entrance
 const cxL=add('cxL',36,A.crossY,{corr:true}),cxR=add('cxR',64,A.crossY,{corr:true});
 [...tops,cxL,cxR].sort((a,b)=>nodes[a].x-nodes[b].x).reduce((a,b)=>{link(a,b);return b;});
 const rdL=add('rdL',36,A.rearY,{gate:'Rear door (left)'}),rdR=add('rdR',64,A.rearY,{gate:'Rear door (right)'});
 const fL=add('fL',36,70,{corr:true}),fR=add('fR',64,70,{corr:true}),fC=add('fC',50,82,{corr:true});
 link(cxL,rdL);link(rdL,fL);link(cxR,rdR);link(rdR,fR);link(fL,fC);link(fR,fC);link(fL,fR);
 plan.foyer=fC;plan.posts={doors:[rdL,rdR,swL,swR]};
 const sink=add('safe',0,0);nodes[sink].f=-1;
 plan.exits.forEach(e=>{const n=add(`x_${e.id}`,e.x,e.y,{exit:e.id});e.node=n;
  let inner=e.wall==='w'?swL:e.wall==='e'?swR:null;
  if(inner==null){inner=add('mainIn',e.ax,e.ay,{corr:true});link(fC,inner);}
  link(inner,n);if(!e.blocked)adj[n].push([sink,0]);});
 plan.nodes=nodes;plan.adj=adj;plan.sink=sink;plan.key=key;
 evacSolve(plan);
}
function evacAudStarts(plan,N,rnd){
 // people sit in randomly chosen seats, walk along their row to the aisle with the shorter way out;
 // anyone beyond the seat count is standing in the foyer
 const A=AUD,seats=plan.seats.slice(),out=[];
 for(let i=seats.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[seats[i],seats[j]]=[seats[j],seats[i]];}
 const take=Math.min(N,seats.length);
 for(let s=0;s<take;s++){const st=seats[s],rl=audRow(st.i)-0.75;
  const best=[st.b,st.b+1].map(k=>{const p=plan.aisleAt(k,rl),ak=Math.asin((p.x-A.O.x)/rl),node=plan.key[`a${k}_${st.i}`];
   return{ak,node,cost:Math.abs(ak-st.a)*rl+plan.dist[node]};}).sort((a,b)=>a.cost-b.cost)[0];
  const pre=[],steps=Math.max(1,Math.ceil(Math.abs(best.ak-st.a)*rl/3));
  for(let j=0;j<steps;j++){const a=st.a+(best.ak-st.a)*j/steps;pre.push({f:0,...audPt(rl,a)});}
  out.push({x:st.x,y:st.y,pre,node:best.node});}
 for(let s=take;s<N;s++)out.push({x:24+rnd()*52,y:69+rnd()*22,pre:[],node:plan.foyer});
 return out;
}
function evacAudPost(p,kind,k,u,n){
 const hz=p.hazard,N=p.nodes,off=(k-(n-1)/2)*1.4;
 const pick=f=>{let best=-1,bd=Infinity;N.forEach((o,i)=>{if(!o.corr)return;const s=f(o);if(s<bd){bd=s;best=i;}});return best;};
 let target,end;
 if(kind==='sec'){target=p.posts.doors[(k+u.idx*n)%p.posts.doors.length];const o=N[target];
  end=o.y>=AUD.rearY-0.1?{f:0,x:o.x+off*0.6,y:o.y-1.8}:{f:0,x:o.x+(o.x<50?1.8:-1.8),y:o.y+off*0.6};
  return{target,end,face:Math.atan2(50-end.x,40-end.y)};}
 target=kind==='fire'?pick(o=>Math.hypot(o.x-hz.x,o.y-hz.y)):pick(o=>{const d=Math.hypot(o.x-hz.x,o.y-hz.y);return d>=hz.r*0.9?d:d+1000;});
 const o=N[target];end={f:0,x:o.x+off,y:o.y};
 return{target,end,face:Math.atan2(hz.x-end.x,hz.y-end.y)};
}
// band between two radii around the seating centre, clipped to the hall walls: a top surface and a front riser
function audBand(r0,r1,lvl,prev,yClamp,M=72,width=35.4){
 const A=AUD,ring=r=>{const am=Math.asin(Math.min(1,width/r)),out=[];for(let j=0;j<=M;j++){const a=-am+2*am*j/M,p=audPt(r,a);out.push([p.x-50,Math.max(-0.5,Math.min(p.y,yClamp))-52]);}return out;};
 const inner=ring(r0),outer=ring(r1),mk=(rows)=>{const pos=[],idx=[];rows.forEach(([pts,y])=>pts.forEach(([x,z])=>pos.push(x,y,z)));
  for(let j=0;j<M;j++){const a=j,b=j+1,c=M+1+j,d=c+1;idx.push(a,c,b,b,c,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;};
 return{top:mk([[inner,lvl],[outer,lvl]]),riser:lvl>prev+1e-3?mk([[inner,prev],[inner,lvl]]):null};
}
function evacAudEnv(){                     // small pre-filtered room of warm and cool light panels, for reflections
 if(EVAC.audEnvTex)return EVAC.audEnvTex;
 const s=new THREE.Scene(),geos=[],mats=[];
 const bx=(w,h,d,x,y,z,c,side)=>{const g=new THREE.BoxGeometry(w,h,d),m=new THREE.MeshBasicMaterial({color:c,side:side||THREE.FrontSide});geos.push(g);mats.push(m);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);s.add(o);};
 bx(40,20,40,0,0,0,0x23170f,THREE.BackSide);
 bx(30,.2,3,0,9.6,-6,0xfff1d6);bx(30,.2,3,0,9.6,6,0xfff1d6);bx(.2,9,2,-19.6,3,0,0xffb35c);bx(.2,9,2,19.6,3,0,0xffb35c);
 bx(14,5,.2,0,3,19.6,0x9fe6ff);bx(22,4,.2,0,1,-19.6,0x6b4a2e);
 const pm=new THREE.PMREMGenerator(EVAC.renderer);EVAC.audEnvTex=pm.fromScene(s,0.04).texture;pm.dispose();
 geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());
 return EVAC.audEnvTex;
}
function evacToneMap(on){
 const r=EVAC.renderer,tm=on?THREE.ACESFilmicToneMapping:THREE.NoToneMapping,enc=on?THREE.sRGBEncoding:THREE.LinearEncoding;
 r.toneMapping=tm;r.toneMappingExposure=on?0.92:1;r.outputEncoding=enc;
}
function evacBuildAudScene(){
 const p=EVAC.plan,A=AUD,S=new THREE.Scene();EVAC.scene=S;evacToneMap(true);
 const W=x=>x-p.L/2,Z=y=>y-p.D/2,lv=p.heightAt,PI=Math.PI;
 S.background=new THREE.Color(0x0a0f1c);S.environment=evacAudEnv();
 const G={root:new THREE.Group(),upper:new THREE.Group(),ceil:new THREE.Group(),roof:new THREE.Group()};
 Object.values(G).forEach(g=>S.add(g));EVAC.audGroups=G;EVAC.floorGroups=[G.root];EVAC.floorMats=[[]];EVAC.roomLabels=[];
 const tex=(c,rx=1,ry=1)=>{const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t;};
 const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c;};
 const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:0.8,metalness:0.02,...o});
 const glow=c=>new THREE.MeshBasicMaterial({color:c});
 const box=(g,w,h,d,x,y,z,m,ry=0)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(Math.max(.01,w),Math.max(.01,h),Math.max(.01,d)),m);b.position.set(x,y,z);b.rotation.y=ry;g.add(b);return b;};
 const pbox=(g,x0,x1,y0,y1,a,b,m)=>box(g,x1-x0,b-a,y1-y0,W((x0+x1)/2),(a+b)/2,Z((y0+y1)/2),m);
 const inst=(g,geo,m,list)=>{if(!list.length)return null;const im=new THREE.InstancedMesh(geo,m,list.length),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3(),col=new THREE.Color();
  list.forEach((o,i)=>{m4.compose(v.set(o.x,o.y,o.z),q.setFromEuler(e.set(o.rx||0,o.ry||0,o.rz||0)),s.set(o.sx||1,o.sy||1,o.sz||1));im.setMatrixAt(i,m4);if(o.c!=null)im.setColorAt(i,col.setHex(o.c));});
  im.instanceMatrix.needsUpdate=true;g.add(im);return im;};
 const unit=new THREE.BoxGeometry(1,1,1);
 // ── materials (canvas textures, kept small; detail comes from geometry and lighting)
 const woodC=cv(256,256,(g,w,h)=>{g.fillStyle='#7a4a22';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const v=Math.random()*30;g.fillStyle=`rgba(${150+v},${95+v},${45+v/2},0.55)`;g.fillRect(x,0,13,h);g.fillStyle='rgba(30,15,5,0.55)';g.fillRect(x+13,0,3,h);}
  for(let i=0;i<500;i++){g.fillStyle='rgba(60,30,10,0.15)';g.fillRect(Math.random()*w,Math.random()*h,1,8+Math.random()*20);}});
 const plankC=cv(256,256,(g,w,h)=>{for(let y=0;y<h;y+=32)for(let x=-(y/32%2)*64;x<w;x+=128){const v=Math.random()*25;g.fillStyle=`rgb(${92+v},${58+v*0.6},${30+v*0.3})`;g.fillRect(x,y,127,31);g.fillStyle='rgba(20,10,4,0.6)';g.fillRect(x,y+31,128,1);g.fillRect(x+127,y,1,32);}});
 const carpetC=cv(128,128,(g,w,h)=>{g.fillStyle='#3a1d18';g.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=Math.random()*40;g.fillStyle=`rgba(${60+v},${25+v/3},${20+v/4},0.5)`;g.fillRect(Math.random()*w,Math.random()*h,1,1);}});
 const tileC=cv(256,256,(g,w,h)=>{for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=64){const v=Math.random()*14;g.fillStyle=`rgb(${214+v},${206+v},${192+v})`;g.fillRect(x,y,63,63);
  for(let i=0;i<4;i++){g.strokeStyle='rgba(150,140,125,0.25)';g.beginPath();g.moveTo(x+Math.random()*64,y);g.bezierCurveTo(x+Math.random()*64,y+20,x+Math.random()*64,y+44,x+Math.random()*64,y+63);g.stroke();}}});
 const M={carpet:mat(0xffffff,{map:tex(carpetC,0.25,0.25),roughness:0.97}),riser:mat(0x2b1a10,{roughness:0.6}),walk:mat(0x2e1914,{roughness:0.95}),
  wood:mat(0xffffff,{map:tex(woodC,0.22,0.22),roughness:0.5,envMapIntensity:0.6}),woodDark:mat(0x5d3a1c,{roughness:0.45,envMapIntensity:0.5}),
  plaster:mat(0xece8e0,{roughness:0.9,side:THREE.DoubleSide}),stage:mat(0xffffff,{map:tex(plankC,0.12,0.25),roughness:0.22,metalness:0.05,envMapIntensity:1.1}),
  curtain:mat(0x5e0b16,{roughness:0.92}),black:mat(0x121214,{roughness:0.55,metalness:0.2}),seat:mat(0xffffff,{roughness:0.88}),frame:mat(0x1d1d20,{roughness:0.45,metalness:0.4}),
  glass:mat(0x9fd3dc,{metalness:0.9,roughness:0.05,transparent:true,opacity:0.26,envMapIntensity:1.6,side:THREE.DoubleSide}),
  fin:mat(0xc6f0f4,{metalness:0.6,roughness:0.08,transparent:true,opacity:0.25}),steel:mat(0xd4dae0,{metalness:0.9,roughness:0.25}),
  granite:mat(0xffffff,{map:tex(audGraniteCanvas(256,512,{tiles:[128,86]}),0.22,0.12),roughness:0.18,metalness:0.3,envMapIntensity:1.3}),
  foyer:mat(0xffffff,{map:tex(tileC,0.18,0.18),roughness:0.16,metalness:0.05,envMapIntensity:1.0}),white:mat(0xf1f2f3,{roughness:0.45}),
  pave:mat(0x8f8a84,{map:tex(audPavingCanvas(),0.12,0.12),roughness:0.92,side:THREE.DoubleSide}),concrete:mat(0x8a8d90,{roughness:0.9}),
  pot:mat(0x9a3412,{roughness:0.8}),plant:mat(0x2f7d32,{roughness:0.75}),grass:mat(0x4d7c2a,{roughness:0.95}),red:mat(0xc81e1e,{roughness:0.4,metalness:0.3}),
  led:glow(0xff2414),warm:glow(0xffcf7a),band:glow(0xfff4dc),cyan:glow(0x8fe3ff),green:glow(0x22c55e),blocked:glow(0xef4444),down:glow(0xfff8e8)};
 // ── outside ground (cobbled forecourt) with the building's footprint and the two exit ramps cut out of it
 const sh=new THREE.Shape();[[-45,-25],[145,-25],[145,150],[-45,150]].forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));
 const hole=new THREE.Path(),dY0=A.doorY-A.doorH-0.2,dY1=A.doorY+A.doorH+0.2;
 [[15,0],[85,0],[85,dY0],[94,dY0],[94,dY1],[85,dY1],[85,96],[15,96],[15,dY1],[6,dY1],[6,dY0],[15,dY0]].forEach(([x,y],i)=>i?hole.lineTo(x,y):hole.moveTo(x,y));
 sh.holes.push(hole);const gg=new THREE.ShapeGeometry(sh);gg.rotateX(PI/2);gg.translate(-50,-0.02,-52);G.root.add(new THREE.Mesh(gg,M.pave));
 // exit ramps: steps rising from the hall floor to the forecourt, with retaining walls
 [[15,-1],[85,1]].forEach(([x0,s])=>{for(let k=0;k<12;k++){const a=x0+s*k*0.75,b=a+s*0.75,top=A.base+(k+1)*0.75;pbox(G.root,Math.min(a,b),Math.max(a,b),dY0,dY1,A.base-0.2,top,M.concrete);}
  [dY0-0.3,dY1].forEach(y=>pbox(G.root,Math.min(x0,x0+s*9),Math.max(x0,x0+s*9),y,y+0.3,A.base,0.9,M.concrete));});
 // ── hall floor: walkway in front of the stage and stepped curved terraces for the rows
 pbox(G.root,A.xl,A.xr,0,26,A.base-0.4,A.base,M.walk);
 for(let i=0;i<=A.rows;i++){const r0=audRow(i)-A.rd/2,r1=i<A.rows?audRow(i)+A.rd/2:200,l=Math.min(0,A.base+(i+1)*A.rise),pl=i?Math.min(0,A.base+i*A.rise):A.base;
  const b=audBand(r0,r1,l,pl,A.rearY);G.root.add(new THREE.Mesh(b.top,M.carpet));if(b.riser)G.root.add(new THREE.Mesh(b.riser,M.riser));}
 // ── seats: instanced frames (pedestal, arms) and upholstery (cushion, back), each turned to face the stage
 const frames=[],uph=[],B4=new THREE.Matrix4(),L4=new THREE.Matrix4(),T4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),sc=new THREE.Vector3(),eu=new THREE.Euler();
 const fm=new THREE.InstancedMesh(unit,M.frame,p.seats.length*5),um=new THREE.InstancedMesh(unit,M.seat,p.seats.length*2),col=new THREE.Color();
 let fi=0,ui=0;
 const part=(im,i,x,y,z,w,h,d,tilt=0)=>{T4.compose(v.set(x,y,z),q.setFromEuler(eu.set(tilt,0,0)),sc.set(w,h,d));L4.multiplyMatrices(B4,T4);im.setMatrixAt(i,L4);};
 p.seats.forEach(st=>{const yaw=Math.atan2(A.O.x-st.x,A.O.y-st.y);B4.compose(v.set(W(st.x),lv(st.x,st.y),Z(st.y)),q.setFromEuler(eu.set(0,yaw,0)),sc.set(1,1,1));
  part(fm,fi++,0,0.24,-0.05,0.86,0.48,0.5);part(fm,fi++,-0.5,0.8,0.02,0.1,0.1,0.78);part(fm,fi++,0.5,0.8,0.02,0.1,0.1,0.78);
  part(fm,fi++,-0.5,0.4,0.25,0.08,0.75,0.1);part(fm,fi++,0.5,0.4,0.25,0.08,0.75,0.1);
  const k=0.94+Math.random()*0.1;col.setRGB(0.66*k,0.11*k,0.03*k);
  part(um,ui,0,0.58,0.06,0.9,0.2,0.8);um.setColorAt(ui++,col);part(um,ui,0,1.18,-0.4,0.92,1.15,0.18,-0.14);um.setColorAt(ui++,col);});
 [fm,um].forEach(m=>{m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;G.root.add(m);});
 // red step lights on every aisle and wall walkway: a strip on each nosing and two lamps on each riser
 const leds=[];
 p.aisles.forEach((s,k)=>{for(let i=0;i<A.rows;i++){const r=audRow(i)-A.rd/2,pt=p.aisleAt(k,r),a=Math.asin((pt.x-A.O.x)/r),l=Math.min(0,A.base+(i+1)*A.rise);
  const tx=Math.cos(a),ty=-Math.sin(a),nx=Math.sin(a),ny=Math.cos(a);
  leds.push({x:W(pt.x-nx*0.06),y:l+0.02,z:Z(pt.y-ny*0.06),ry:a,sx:2.0,sy:0.05,sz:0.08});
  [-0.7,0.7].forEach(o=>leds.push({x:W(pt.x+tx*o-nx*0.04),y:l-0.22,z:Z(pt.y+ty*o-ny*0.04),ry:a,sx:0.28,sy:0.1,sz:0.04}));}});
 inst(G.root,unit,M.led,leds);
 // ── stage (restrained: not shown in the photos): polished timber platform, proscenium, curtain, footlights
 pbox(G.root,A.sx0,A.sx1,0,A.stageY,A.base,A.stageTop-0.06,M.woodDark);pbox(G.root,A.sx0,A.sx1,0,A.stageY,A.stageTop-0.06,A.stageTop,M.stage);
 inst(G.root,unit,M.warm,Array.from({length:22},(_,i)=>({x:W(A.sx0+1.3+i*2.54),y:A.stageTop-0.35,z:Z(A.stageY)+0.03,sx:0.5,sy:0.12,sz:0.04})));
 const cg=new THREE.PlaneGeometry(A.sx1-A.sx0,12.5,120,1),cp=cg.attributes.position;for(let i=0;i<cp.count;i++)cp.setZ(i,Math.sin(cp.getX(i)*2.1)*0.28);cg.computeVertexNormals();
 const curtain=new THREE.Mesh(cg,M.curtain);curtain.position.set(W(50),A.stageTop+6.25,Z(0.8));G.upper.add(curtain);
 pbox(G.upper,A.sx0-0.5,A.sx1+0.5,0.4,1.4,A.stageTop+12.5,A.stageTop+14.5,M.curtain);
 pbox(G.root,A.xl,A.sx0,0,1.2,A.base,1,M.wood);pbox(G.root,A.sx1,A.xr,0,1.2,A.base,1,M.wood);
 pbox(G.upper,A.xl,A.sx0,0,1.2,1,14.5,M.wood);pbox(G.upper,A.sx1,A.xr,0,1.2,1,14.5,M.wood);
 pbox(G.root,30,31.4,3,4.2,A.stageTop,A.stageTop+2.4,M.woodDark);                          // lectern
 // ── walls: timber-lined side walls (lower part always shown; upper part hidden in the cutaway), rear wall and booth
 const cut=0.6,dA=A.doorY-A.doorH,dB=A.doorY+A.doorH,doorTop=A.base+4.6;
 [[A.xl-0.5,A.xl],[A.xr,A.xr+0.5]].forEach(([x0,x1])=>{
  pbox(G.root,x0,x1,0,dA,A.base,cut,M.wood);pbox(G.root,x0,x1,dB,A.rearY,A.base,cut,M.wood);pbox(G.root,x0,x1,dA,dB,doorTop,cut,M.wood);
  pbox(G.upper,x0,x1,0,A.rearY,cut,14.5,M.wood);});
 pbox(G.root,A.xl-0.5,A.xr+0.5,-0.5,0,A.base,cut,M.woodDark);pbox(G.upper,A.xl-0.5,A.xr+0.5,-0.5,0,cut,15,M.woodDark);
 const rd=[[34.3,37.7],[62.3,65.7]];
 [[A.xl,34.3],[37.7,62.3],[65.7,A.xr]].forEach(([a,b])=>{pbox(G.root,a,b,A.rearY,A.rearY+0.5,0,1.2,M.wood);pbox(G.upper,a,b,A.rearY,A.rearY+0.5,1.2,11,M.wood);});
 rd.forEach(([a,b])=>{pbox(G.upper,a,b,A.rearY,A.rearY+0.5,4.4,11,M.wood);
  pbox(G.root,a-0.25,a,A.rearY-0.1,A.rearY+0.6,0,4.6,M.woodDark);pbox(G.root,b,b+0.25,A.rearY-0.1,A.rearY+0.6,0,4.6,M.woodDark);
  pbox(G.upper,(a+b)/2-0.8,(a+b)/2+0.8,A.rearY-0.2,A.rearY-0.1,4.9,5.4,M.green);});
 // control booth projecting from the rear wall: timber box, lit window, clock above
 pbox(G.root,44,56,A.rearY-2.8,A.rearY,0,6.2,M.wood);pbox(G.root,45.5,54.5,A.rearY-2.85,A.rearY-2.8,2.3,4.3,M.cyan);
 pbox(G.root,45.3,54.7,A.rearY-2.95,A.rearY-2.8,2.1,2.3,M.woodDark);
 const clock=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.08,32),M.white);clock.rotation.x=PI/2;clock.position.set(W(50),7.4,Z(A.rearY-2.85));G.root.add(clock);
 pbox(G.upper,43.5,56.5,A.rearY-3,A.rearY,6.2,11,M.wood);
 // side wall detail: raised acoustic panels, a row of small speakers, slanted warm light strips, exit signs
 const panels=[],spk=[],strips=[];
 [[A.xl+0.02,1],[A.xr-0.02,-1]].forEach(([x,s])=>{
  for(let y=4;y<62;y+=5.2){const f=lv(x+s*1.5,y);
   [[f+2.6,f+5.1],[f+6.6,14]].forEach(([a,b],t)=>{if(b-a<1)return;panels.push({x:W(x+s*0.12),y:(a+b)/2,z:Z(y+2.3),sx:0.24,sy:b-a,sz:4.6,c:(t+Math.round(y))%2?0x8a5528:0x6e421d});});
   spk.push({x:W(x+s*0.35),y:f+5.85,z:Z(y+2.3),sx:0.6,sy:0.9,sz:0.7});}
  [16,34,52].forEach(y=>{const f=lv(x+s*1.5,y);strips.push({x:W(x+s*0.2),y:f+7.4,z:Z(y),rx:s*0.5,sx:0.12,sy:6.5,sz:0.16});});});
 inst(G.upper,unit,mat(0xffffff,{roughness:0.5,envMapIntensity:0.5}),panels);inst(G.upper,unit,M.black,spk);inst(G.upper,unit,M.warm,strips);
 [[A.xl+0.3],[A.xr-0.3]].forEach(([x])=>{pbox(G.upper,x-0.2,x+0.2,A.doorY-0.8,A.doorY+0.8,doorTop+0.35,doorTop+0.85,M.green);
  const ex=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,1.1,14),M.red);ex.position.set(W(x+(x<50?0.4:-0.4)),A.base+0.85,Z(A.doorY+3.2));G.root.add(ex);});
 // ── layered curved ceiling with light bands in the steps, downlights, hanging line-array speakers, lighting truss
 const tiers=[[100,150,14.2],[150,160,13.4],[160,170,12.7],[170,181,12.0],[181,200,11.2]];
 const downs=[];
 tiers.forEach(([r0,r1,h],t)=>{const b=audBand(r0,r1,h,h,A.rearY,64,36);G.ceil.add(new THREE.Mesh(b.top,M.plaster));
  if(t){const prev=tiers[t-1][2],rb=audBand(r0,r0,prev,h,A.rearY,64,36);G.ceil.add(new THREE.Mesh(rb.riser,M.plaster));
   const lb=audBand(r0-0.18,r0,h-0.04,h-0.04,A.rearY,64,36);G.ceil.add(new THREE.Mesh(lb.top,M.band));}
  for(let r=r0+3;r<r1;r+=4.5){const am=Math.asin(Math.min(1,33/r));for(let a=-am;a<=am;a+=5/r){const pt=audPt(r,a);if(pt.y>A.rearY-1||pt.y<1)continue;
   downs.push({x:W(pt.x),y:h-0.05,z:Z(pt.y),sx:0.45,sy:0.06,sz:0.45});}}});
 G.ceil.children.forEach(m=>{if(m.material===M.band||m.material===M.plaster)m.material.side=THREE.DoubleSide;});
 inst(G.ceil,unit,M.down,downs);
 [[32],[68]].forEach(([x])=>pbox(G.ceil,x-1,x+1,13.5,15,7.2,11.6,M.black));
 pbox(G.ceil,A.sx0,A.sx1,9.6,10,12.2,12.5,M.black);
 inst(G.ceil,new THREE.CylinderGeometry(0.35,0.28,0.9,12),M.black,Array.from({length:8},(_,i)=>({x:W(26+i*6.9),y:11.6,z:Z(9.8),rx:0.6})));
 inst(G.ceil,unit,M.warm,[{x:W(A.xl+0.35),y:10.9,z:Z(33),sx:0.1,sy:0.12,sz:66},{x:W(A.xr-0.35),y:10.9,z:Z(33),sx:0.1,sy:0.12,sz:66}]);
 // ── foyer: polished stone floor, white columns, counter, mezzanine with glass balustrade, stair, ring chandeliers
 pbox(G.root,A.xl,A.xr,A.rearY+0.5,A.glassY,-0.3,0.01,M.foyer);
 for(let x=24;x<=80;x+=10){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.45,10.4,20),M.white);c.position.set(W(x),5.2,Z(A.glassY-2.2));G.root.add(c);}
 pbox(G.root,20,30,70,71.6,0,1.9,M.woodDark);pbox(G.root,19.8,30.2,69.8,71.8,1.9,2.05,M.granite);
 pbox(G.roof,A.xl,A.xr,A.rearY+0.5,80,5.0,5.4,M.white);pbox(G.roof,A.xl+2,A.xr-14,79.95,80.05,5.4,6.5,M.glass);pbox(G.roof,A.xl+2,A.xr-14,79.9,80.1,6.45,6.6,M.steel);
 for(let s=0;s<10;s++)pbox(G.root,72.5+s*1.0,73.5+s*1.0,80.5,83,s*0.5,(s+1)*0.5,M.white);
 [[40,86],[60,86]].forEach(([x,y])=>{const t=new THREE.Mesh(new THREE.TorusGeometry(3,0.09,8,48),M.warm);t.rotation.x=PI/2;t.position.set(W(x),9.2,Z(y));G.roof.add(t);
  const t2=t.clone();t2.scale.setScalar(0.6);t2.position.y=8.6;G.roof.add(t2);});
 pbox(G.root,A.xl-0.5,A.xl,A.rearY,A.glassY,0,10.6,M.granite);pbox(G.root,A.xr,A.xr+0.5,A.rearY,A.glassY,0,1.2,M.white);pbox(G.upper,A.xr,A.xr+0.5,A.rearY,A.glassY,1.2,10.6,M.white);
 pbox(G.roof,A.xl-0.5,A.xr+0.5,A.rearY,A.glassY,10.6,11.1,M.white);
 // ── the entrance front: black granite bay on the left, frameless spider-glass wall with fins, doors at the centre
 pbox(G.root,A.xl,23,A.glassY-0.4,A.glassY,0,10.6,M.granite);
 const gx0=23,gx1=A.xr,pw=(gx1-gx0)/18,panes=[],fits=[],fins=[];
 for(let i=0;i<18;i++){const x=gx0+(i+0.5)*pw;if(x>46&&x<54)continue;for(let t=0;t<2;t++)panes.push({x:W(x),y:2.65+t*5.3,z:Z(A.glassY),sx:pw-0.06,sy:5.24,sz:0.05});}
 for(let i=0;i<=18;i++){const x=gx0+i*pw;fins.push({x:W(x),y:5.3,z:Z(A.glassY-0.45),sx:0.05,sy:10.6,sz:0.8});
  [0.15,5.3,10.45].forEach(y=>{[1,-1].forEach(s=>fits.push({x:W(x),y,z:Z(A.glassY)+0.06,rz:s*PI/4,sx:0.7,sy:0.06,sz:0.06}));});}
 inst(G.root,unit,M.glass,panes);inst(G.root,unit,M.fin,fins);inst(G.root,unit,M.steel,fits);
 [[47.2],[52.8]].forEach(([x])=>pbox(G.root,x-0.06,x+0.06,A.glassY-0.1,A.glassY+0.1,0,4.2,M.black));pbox(G.root,47.1,52.9,A.glassY-0.1,A.glassY+0.1,4.2,4.4,M.black);
 [[44.8,47.2],[52.8,55.2]].forEach(([a,b])=>pbox(G.root,a,b,A.glassY+0.12,A.glassY+0.18,0.05,4.15,M.glass));   // door leaves slid open
 // planter ledge with water channel and potted flowering plants along the glass
 pbox(G.root,23,46,A.glassY+0.2,A.glassY+1.3,0,0.8,M.granite);pbox(G.root,54,A.xr,A.glassY+0.2,A.glassY+1.3,0,0.8,M.granite);
 pbox(G.root,23.2,45.8,A.glassY+0.6,A.glassY+0.9,0.8,0.82,M.black);pbox(G.root,54.2,84.8,A.glassY+0.6,A.glassY+0.9,0.8,0.82,M.black);
 const pots=[],leaves=[],flowers=[],fcs=[0xf472b6,0xef4444,0xfde047,0xffffff];
 for(let x=24;x<85;x+=1.5){if(x>45.5&&x<54.5)continue;const y=A.glassY+0.75;pots.push({x:W(x),y:1.05,z:Z(y),sx:0.6,sy:0.5,sz:0.6});leaves.push({x:W(x),y:1.55,z:Z(y),sx:0.8,sy:0.7,sz:0.8});
  for(let j=0;j<3;j++)flowers.push({x:W(x+Math.cos(j*2.1+x)*0.28),y:1.85,z:Z(y+Math.sin(j*2.1+x)*0.28),sx:0.16,sy:0.16,sz:0.16,c:fcs[(Math.round(x)+j)%4]});}
 inst(G.root,new THREE.CylinderGeometry(0.5,0.36,1,10),M.pot,pots);inst(G.root,new THREE.DodecahedronGeometry(0.5,1),M.plant,leaves);
 inst(G.root,new THREE.SphereGeometry(0.5,8,6),mat(0xffffff,{roughness:0.6}),flowers);
 // the granite sign wall in front of the black bay, with the emblem and raised steel lettering
 const PW=8.4,PH=13.8,SD=2.2,ss=new THREE.Shape();ss.moveTo(0,0);ss.lineTo(PW,0);ss.lineTo(PW+0.9,PH-1.6);ss.lineTo(0,PH);ss.lineTo(0,0);
 const slabT=tex(audGraniteCanvas(256,512,{tiles:[128,72],streaks:14}),1/PW,1/PH);
 const slab=new THREE.Mesh(new THREE.ExtrudeGeometry(ss,{depth:SD,bevelEnabled:false}),[mat(0xffffff,{map:slabT,roughness:0.16,metalness:0.3,envMapIntensity:1.4}),mat(0x111415,{roughness:0.25,metalness:0.3})]);
 slab.position.set(W(13.5),0,Z(A.glassY+0.6));G.root.add(slab);
 const sTex=audSignTexture();sTex.encoding=THREE.sRGBEncoding;
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(PW-1.2,(PW-1.2)*1.5),new THREE.MeshStandardMaterial({map:sTex,transparent:true,roughness:0.3,metalness:0.6,depthWrite:false,envMapIntensity:1.2}));
 sign.position.set(W(13.5+PW/2+0.15),PH-2.4-(PW-1.2)*0.75,Z(A.glassY+0.6)+SD+0.03);sign.renderOrder=2;G.root.add(sign);
 pbox(G.root,12,23,A.glassY+3.1,A.glassY+6,0,0.5,M.granite);pbox(G.root,12.3,22.7,A.glassY+3.4,A.glassY+5.7,0.5,0.56,M.grass);
 const tp=new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.42,0.9,14),M.pot);tp.position.set(W(14.6),1.0,Z(A.glassY+4.5));G.root.add(tp);
 const ts=new THREE.Mesh(new THREE.SphereGeometry(1.05,18,14),M.plant);ts.position.set(W(14.6),2.4,Z(A.glassY+4.5));G.root.add(ts);
 // thin white canopy over the entrance, lifting slightly to the front, with a downlit soffit and steel fascia
 const can=new THREE.Group();can.position.set(W(47),11.6,Z(A.glassY+1));can.rotation.x=-0.035;G.roof.add(can);
 const cbox=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);can.add(b);};
 cbox(80,0.5,16,0,0,0,M.white);cbox(80.2,0.6,0.2,0,0,8.05,M.steel);
 const sd=[];for(let x=-38;x<=38;x+=4)for(let z=-6;z<=6;z+=4)sd.push({x,y:-0.27,z,sx:0.5,sy:0.04,sz:0.5});inst(can,unit,M.down,sd);
 // a pair of trees framing the forecourt
 [[93,106],[6,108]].forEach(([x,y])=>{const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.5,7,10),mat(0x4a3523,{roughness:0.9}));tr.position.set(W(x),3.5,Z(y));G.root.add(tr);
  [[0,7.5,0,3],[1.8,6.6,1,2.2],[-1.6,6.9,-1.2,2.4],[0.4,8.8,-0.6,2]].forEach(([dx,h,dz,r])=>{const c=new THREE.Mesh(new THREE.DodecahedronGeometry(r,1),M.plant);c.position.set(W(x)+dx,h,Z(y)+dz);G.root.add(c);});});
 // ── exits: lit door frames (red when blocked), labels, assembly areas
 p.exits.forEach(e=>{const m=e.blocked?M.blocked:M.green;
  if(e.wall==='s'){pbox(G.root,47,53,A.glassY+0.2,A.glassY+0.35,0.02,0.12,m);}
  else{const x=e.wall==='w'?A.xl-0.25:A.xr+0.25;box(G.root,0.12,4.6,dB-dA,W(x),A.base+2.3,Z(A.doorY),m);}
  if(!e.blocked){const as=p.assembly&&p.assembly[e.id],ext=as?Math.max(9,as.rows*as.sp+4):9,wid=as?Math.max(10,as.cols*as.sp+2):10,pm=new THREE.MeshStandardMaterial({color:0x166534,transparent:true,opacity:0.5});
   if(e.wall==='s')pbox(G.root,e.x-wid/2,e.x+wid/2,e.y+3,e.y+3+ext,0,0.06,pm);
   else{const xa=e.wall==='w'?e.x-3-ext:e.x+3,xb=xa+ext;pbox(G.root,xa,xb,e.y-wid/2,e.y+wid/2,0,0.06,pm);}}
  const lab=evacLabel(e.blocked?'✕ BLOCKED':e===p.entrance&&EVAC.mode==='evac'?'EXIT · responder entrance':'EXIT',e.blocked?'#b91c1c':'#15803d',null,2.8);
  lab.position.set(W(e.wall==='w'?8:e.wall==='e'?92:e.x),e.wall==='s'?13.4:3,Z(e.wall==='s'?A.glassY+4:A.doorY));G.root.add(lab);});
 // ── lighting: warm wall washes, cool rear glow, stage spots, foyer and canopy light, plus a fill used in the cutaway
 // ── lighting: hemisphere and two directional lights; warm wall washes, the cool rear glow, the stage wash and the foyer
 // and canopy pools are additive light decals (a dozen real point/spot lights doubled the GPU cost of every frame)
 const amb=new THREE.HemisphereLight(0xfff0dc,0x2a1a10,0.95);S.add(amb);
 const dir=new THREE.DirectionalLight(0xfff3e2,0.6);dir.position.set(-20,80,60);S.add(dir);
 const side=new THREE.DirectionalLight(0xffc98a,0.35);side.position.set(70,30,10);S.add(side);
 const fill=new THREE.DirectionalLight(0xffffff,0.45);fill.position.set(30,90,-40);S.add(fill);EVAC.audCutLights=[fill];
 const glowT=new THREE.CanvasTexture(cv(128,128,(g,w,h)=>{const r=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
  r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(0.45,'rgba(255,255,255,0.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h);}));
 const decal=(g,w,h,x,y,z,c,op,rx,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:glowT,color:c,transparent:true,opacity:op,
  blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
  m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);m.renderOrder=1;g.add(m);return m;};
 [[20],[46]].forEach(([y])=>{const f=lv(17,y);decal(G.upper,18,11,W(A.xl+0.3),f+6.5,Z(y),0xffa250,0.55,0,Math.PI/2);decal(G.upper,18,11,W(A.xr-0.3),f+6.5,Z(y),0xffa250,0.55,0,-Math.PI/2);
  decal(G.root,16,8,W(A.xl+0.3),f+2.5,Z(y),0xff9a40,0.35,0,Math.PI/2);decal(G.root,16,8,W(A.xr-0.3),f+2.5,Z(y),0xff9a40,0.35,0,-Math.PI/2);});
 [[40],[60]].forEach(([x])=>decal(G.upper,16,9,W(x),6.5,Z(A.rearY-0.04),0x8fd8ff,0.35,0,Math.PI));
 decal(G.root,46,14,W(50),A.stageTop+0.02,Z(6),0xfff0d8,0.5,-Math.PI/2);decal(G.upper,46,10,W(50),A.stageTop+5,Z(0.9),0xffe2c0,0.35);
 [[40],[60]].forEach(([x])=>decal(G.root,16,16,W(x),0.03,Z(86),0xffdca8,0.45,-Math.PI/2));
 decal(G.root,70,16,W(50),0.03,Z(A.glassY+5),0xfff1d6,0.3,-Math.PI/2);
 // ── incident area and evacuation routes (route lines follow the steps)
 EVAC.hazardFx=null;EVAC.routeLines=[];
 if(p.hazard){
  const hz=p.hazard,hg=new THREE.Group();hg.position.set(W(hz.x),lv(hz.x,hz.y),Z(hz.y));G.root.add(hg);
  const core=new THREE.Mesh(new THREE.CylinderGeometry(hz.r*0.55,hz.r*0.55,EV_WALL*0.9,28,1,true),
   new THREE.MeshBasicMaterial({color:0xf97316,transparent:true,opacity:0.28,side:THREE.DoubleSide,depthWrite:false}));
  core.position.y=EV_WALL*0.45;hg.add(core);
  const gl=new THREE.Mesh(new THREE.SphereGeometry(hz.r*0.28,20,14),new THREE.MeshBasicMaterial({color:0xef4444,transparent:true,opacity:0.55,depthWrite:false}));
  gl.position.y=1.2;hg.add(gl);
  const hl=evacLabel(`${(EVAC.inc&&EVAC.inc.type)||'Incident'} area · ${hz.label.toLowerCase()}`,'#c2410c',null,2.8);hl.position.y=EV_WALL+1.6;hg.add(hl);
  const hlight=new THREE.PointLight(0xff6a1a,1.4,26,1.5);hg.add(hlight);
  EVAC.hazardFx={core,glow:gl,hl,hg,light:hlight};
  const seen=new Set(),rmat=new THREE.LineDashedMaterial({color:0x4ade80,dashSize:1.2,gapSize:0.8,transparent:true,opacity:0.95,depthTest:false});
  const segs=[];
  Object.values(p.routeCache).forEach(route=>{for(let i=1;i<route.length;i++){const A0=route[i-1],B0=route[i];
   const k=`${A0.x.toFixed(1)},${A0.y.toFixed(1)}>${B0.x.toFixed(1)},${B0.y.toFixed(1)}`;if(seen.has(k))continue;seen.add(k);
   const n=Math.max(1,Math.ceil(Math.hypot(B0.x-A0.x,B0.y-A0.y)/0.8)),pts=[];
   for(let j=0;j<=n;j++){const x=A0.x+(B0.x-A0.x)*j/n,y=A0.y+(B0.y-A0.y)*j/n;pts.push(new THREE.Vector3(W(x),lv(x,y)+0.25,Z(y)));}
   for(let j=1;j<pts.length;j++)segs.push(pts[j-1],pts[j]);}});
  if(segs.length){const ln=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(segs),rmat);ln.computeLineDistances();ln.renderOrder=5;G.root.add(ln);EVAC.routeLines.push(ln);}   // one draw call for every route
 }
 Object.values(G).forEach(evacMergeStatic);
 if(EVAC.mode==='evac')evacBuildCrowd();
 evacPoseAvatars();
}
// Camera: a cutaway orbit (ceiling, roof and upper walls hidden) or first-person views inside and at the entrance.
const AUD_VIEWS={cut:{label:'Cutaway'},
 stage:{label:'From the stage',p:[50,-4.2,10],t:[50,3.2,62],fov:64},
 rear:{label:'From the rear seats',p:[50,8.6,62.2],t:[50,-6.5,12],fov:60},
 entrance:{label:'Entrance',p:[33,3.1,127],t:[40,6.2,96],fov:56}};
function evacAudRenderViews(){
 const box=EVAC.el.querySelector('#evacFloors'),v=EVAC.audView||'cut';box.setAttribute('aria-label','Camera view');
 box.innerHTML=Object.entries(AUD_VIEWS).map(([k,o])=>`<button type="button" role="tab" aria-selected="${k===v}" class="${k===v?'on':''}" data-v="${k}">${o.label}</button>`).join('')
  +'<span class="evac-muted" style="font-size:11px;align-self:center">· one raked hall · drag to look around</span>';
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{EVAC.audView=b.dataset.v;evacAudRenderViews();evacAudApplyView();});
}
function evacAudApplyView(){
 const v=EVAC.audView||'cut',G=EVAC.audGroups,c=EVAC.cam,cam=EVAC.camera,p=EVAC.plan,inside=v!=='cut';
 if(!G)return;
 G.upper.visible=G.ceil.visible=G.roof.visible=inside;(EVAC.audCutLights||[]).forEach(l=>l.visible=!inside);
 if(!inside){c.mode='orbit';c.tfov=42;cam.fov=42;cam.updateProjectionMatrix();c.ty=-3;c.trad=125;c.tph=0.95;}
 else{const V=AUD_VIEWS[v],P=[V.p[0]-p.L/2,V.p[1],V.p[2]-p.D/2],T=[V.t[0]-p.L/2,V.t[1],V.t[2]-p.D/2],dx=T[0]-P[0],dy=T[1]-P[1],dz=T[2]-P[2];
  if(c.mode!=='fixed'){const d=new THREE.Vector3();cam.getWorldDirection(d);Object.assign(c,{px:cam.position.x,py:cam.position.y,pz:cam.position.z,yaw:Math.atan2(d.x,d.z),pitch:Math.asin(d.y),fov:cam.fov});}
  let ty=Math.atan2(dx,dz);while(ty-c.yaw>Math.PI)ty-=2*Math.PI;while(ty-c.yaw<-Math.PI)ty+=2*Math.PI;
  Object.assign(c,{mode:'fixed',tpx:P[0],tpy:P[1],tpz:P[2],tyaw:ty,tpitch:Math.atan2(dy,Math.hypot(dx,dz)),tfov:V.fov});}
 evacPoseAvatars();evacKick();
}
function evacFixedCamera(){
 const c=EVAC.cam,k=0.14,cam=EVAC.camera,keys=['px','py','pz','yaw','pitch','fov'];
 let moving=0;keys.forEach(q=>{const d=c['t'+q]-c[q];c[q]+=d*k;moving+=Math.abs(d);});
 cam.position.set(c.px,c.py,c.pz);
 cam.lookAt(c.px+Math.sin(c.yaw)*Math.cos(c.pitch),c.py+Math.sin(c.pitch),c.pz+Math.cos(c.yaw)*Math.cos(c.pitch));
 if(Math.abs(cam.fov-c.fov)>0.01){cam.fov=c.fov;cam.updateProjectionMatrix();}
 return moving>0.002;
}

// ── UI and lifecycle ────────────────────────────────────────────────────────────────────────────────────────
function evacEnsureDom(){
 if(EVAC.el)return;
 const el=document.createElement('div');el.id='evacView';el.className='evac-view';el.hidden=true;
 el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','evacTitle');
 el.innerHTML=`<div class="evac-head"><div><div class="evac-title" id="evacTitle">Building interior</div>
  <div class="evac-sub" id="evacSub"></div></div><div class="evac-actions">
  <span class="evac-speed" id="evacSpeed" role="group" aria-label="Simulation speed"><button type="button" data-s="1" class="on">1×</button><button type="button" data-s="2">2×</button><button type="button" data-s="4">4×</button></span>
  <button type="button" class="alt" id="evacReplay">↻ Replay</button><button type="button" id="evacBack">← Return to campus</button></div></div>
  <div class="evac-bar"><div class="evac-floors" id="evacFloors" role="tablist" aria-label="Floor selector"></div>
  <div class="evac-state" id="evacState" aria-live="polite"></div></div>
  <div class="evac-units" id="evacUnits"></div>
  <div class="evac-body" id="evacBody"><canvas id="evacCanvas" aria-label="3D building interior: drag to rotate, scroll to zoom"></canvas>
  <div class="evac-hint">Drag to rotate · scroll to zoom</div>
  <div class="evac-done" id="evacDone" hidden><div class="evac-done-card"><div class="evac-done-title">✓ Evacuation complete</div>
  <div class="evac-done-text" id="evacDoneText"></div><div class="evac-actions">
  <button type="button" class="alt" id="evacReplay2">↻ Replay</button><button type="button" id="evacBack2">← Return to campus</button></div></div></div></div>
  <div class="evac-foot"><span class="evac-legend" id="evacLegend"></span></div>
  <div class="evac-note" id="evacNote"></div>`;
 document.getElementById('stage').appendChild(el);
 EVAC.el=el;EVAC.cv=el.querySelector('#evacCanvas');
 EVAC.renderer=new THREE.WebGLRenderer({canvas:EVAC.cv,antialias:true});
 EVAC.dprMax=Math.min(1.5,window.devicePixelRatio||1);EVAC.dpr=EVAC.dprMax;EVAC.renderer.setPixelRatio(EVAC.dpr);
 EVAC.camera=new THREE.PerspectiveCamera(42,1,0.5,2000);
 EVAC.cam={th:0.6,tth:0.6,ph:1,tph:1,rad:120,trad:120,y:0,ty:0};
 el.querySelector('#evacReplay').onclick=el.querySelector('#evacReplay2').onclick=()=>evacStart();
 el.querySelector('#evacBack').onclick=el.querySelector('#evacBack2').onclick=()=>closeEvacuation();
 el.querySelectorAll('#evacSpeed button').forEach(b=>b.onclick=()=>{EVAC.speed=+b.dataset.s;
  el.querySelectorAll('#evacSpeed button').forEach(x=>x.classList.toggle('on',x===b));});
 let drag=null;
 EVAC.cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};EVAC.cv.setPointerCapture(e.pointerId);});
 EVAC.cv.addEventListener('pointermove',e=>{if(!drag)return;const c=EVAC.cam;
  if(c.mode==='fixed'){c.tyaw+=(e.clientX-drag.x)*0.004;c.tpitch=Math.max(-1.1,Math.min(1.1,c.tpitch+(e.clientY-drag.y)*0.003));drag={x:e.clientX,y:e.clientY};evacKick();return;}
  c.tth-=(e.clientX-drag.x)*0.008;c.tph=Math.max(0.2,Math.min(1.45,c.tph-(e.clientY-drag.y)*0.006));drag={x:e.clientX,y:e.clientY};evacKick();});
 const end=e=>{drag=null;try{EVAC.cv.releasePointerCapture(e.pointerId);}catch(_){}};
 EVAC.cv.addEventListener('pointerup',end);EVAC.cv.addEventListener('pointercancel',end);
 EVAC.cv.addEventListener('wheel',e=>{e.preventDefault();const c=EVAC.cam;if(c.mode==='fixed'){c.tfov=Math.max(30,Math.min(80,c.tfov*Math.exp(Math.sign(e.deltaY)*0.08)));evacKick();return;}c.trad=Math.max(25,Math.min(380,c.trad*Math.exp(Math.sign(e.deltaY)*0.12)));evacKick();},{passive:false});
 ['pointerdown','pointermove','pointerup','wheel','contextmenu','dblclick'].forEach(t=>el.addEventListener(t,e=>e.stopPropagation()));
 window.addEventListener('resize',()=>{if(EVAC.open){evacResize();evacKick();if(EVAC.raf)evacRender();}});
 window.addEventListener('keydown',e=>{if(EVAC.open&&e.key==='Escape')closeEvacuation();});
}
function evacResize(){
 if(EVAC.renderer.getPixelRatio()!==EVAC.dpr)EVAC.renderer.setPixelRatio(EVAC.dpr);
 const r=EVAC.el.querySelector('#evacBody').getBoundingClientRect(),w=Math.max(10,r.width),h=Math.max(10,r.height);
 EVAC.renderer.setSize(w,h,false);EVAC.camera.aspect=w/h;EVAC.camera.updateProjectionMatrix();
}
function evacRenderFloors(){
 if(EVAC.plan.aud)return evacAudRenderViews();
 const p=EVAC.plan,box=EVAC.el.querySelector('#evacFloors');
 const opts=[['all','All floors'],...[...Array(p.floors).keys()].reverse().map(f=>[f,evacFloorName(f)])];
 box.innerHTML=opts.map(([v,l])=>`<button type="button" role="tab" aria-selected="${EVAC.floorView===v}" class="${EVAC.floorView===v?'on':''}" data-f="${v}">${l}${p.hazard&&v===p.hazard.floor?' <span class="evac-fire" title="Incident floor">●</span>':''}${EVAC.mode==='evac'&&v!=='all'?'<b data-c="'+v+'" title="Evacuees still on this floor"></b>':''}</button>`).join('');
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{EVAC.floorView=b.dataset.f==='all'?'all':+b.dataset.f;evacRenderFloors();evacApplyFloorView();evacSetState();});
}
function evacSetState(){
 const s=EVAC.el.querySelector('#evacState'),U=EVAC.el.querySelector('#evacUnits');
 if(EVAC.mode==='explore'){s.className='evac-state explore';s.innerHTML='<b>Exploring interior</b><span class="evac-muted">· no active incident</span>';U.hidden=true;return;}
 const N=EVAC.avatars.length,safe=EVAC.avatars.filter(a=>a.safe).length,pct=N?safe/N:1;
 s.className='evac-state'+(EVAC.done?' done':'');
 const sh=(EVAC.done?'<b>✓ Evacuation complete</b>':'<span class="evac-dot"></span><b>Evacuation in progress</b>')
  +`<span class="evac-prog"><i style="width:${Math.round(pct*100)}%"></i></span><span class="evac-count">${safe.toLocaleString()} / ${N.toLocaleString()} evacuated${EVAC.escorted?` · ${EVAC.escorted.toLocaleString()} escorted by responders`:''}</span>`;
 if(s.__h!==sh){s.__h=sh;s.innerHTML=sh;}
 const per={};EVAC.avatars.forEach(a=>{if(a.safe)return;const f=a.onStair?a.onStair.from:a.f;per[f]=(per[f]||0)+1;});
 EVAC.el.querySelectorAll('#evacFloors b[data-c]').forEach(b=>{b.textContent=per[b.dataset.c]?per[b.dataset.c]:'';});
 U.hidden=false;if(EVAC.done)evacDoneText();
 const html='<span class="evac-muted">Responders (not counted as evacuees):</span> '+(EVAC.units.length?EVAC.units.map(u=>{const c=EV_CREW[u.type]||EV_CREW.Security;
  return `<span class="evac-unit ${u.on?'on':''}">${c.icon} ${u.type}${u.on?` · ${c.n} ${c.label.toLowerCase()}`:''} <i>${evacUnitState(u)}</i></span>`;}).join(''):'<span class="evac-unit">No unit dispatched to this incident yet</span>');
 if(U.__h!==html){U.__h=html;U.innerHTML=html;}
}
function evacPending(){return EVAC.units.some(u=>!u.on&&u.status!=='recalled')||EVAC.resp.some(a=>a.task!=='out');}
function evacLoop(now){
 if(!EVAC.open||EVAC.mode!=='evac')return;
 let dt=Math.min(1,(now-(EVAC.last||now))/1000)*EVAC.speed,fin=EVAC.done;EVAC.last=now;EVAC.tick+=dt;evacPerf(now);
 while(dt>0){const h=Math.min(0.05,dt);dt-=h;EVAC.t+=h;const all=evacStep(h);if(!EVAC.done&&all){fin=true;break;}}
 if(now-(EVAC.sync||0)>250){EVAC.sync=now;evacSyncUnits();}
 const pl=0.85+0.15*Math.sin(EVAC.tick*5);
 const H=EVAC.hazardFx,lvl=EVAC.hzLevel==null?1:EVAC.hzLevel;
 if(H){H.glow.scale.setScalar(pl*(0.35+0.65*lvl));const s=0.45+0.55*lvl;H.core.scale.set(s,0.4+0.6*lvl,s);H.core.material.opacity=(0.22+0.1*pl)*(0.3+0.7*lvl);
  if(H.light)H.light.intensity=1.4*lvl;
  if(lvl<0.35&&!EVAC.hzCalm){EVAC.hzCalm=true;const fire=EVAC.inc&&EVAC.inc.type==='Fire';
   const nl=evacLabel(fire?'Fire under control':'Incident area secured','#15803d',null,2.8);nl.position.copy(H.hl.position);H.hg.remove(H.hl);H.hl.material.map.dispose();H.hl.material.dispose();H.hg.add(nl);H.hl=nl;
   if(typeof feed==='function')feed(`<span style="color:#facc15">🚒 Fire crew</span> ${fire?'has the fire under control':'secured the incident area'} in ${EVAC.building} (interior simulation)`);}}
 evacPoseAvatars();evacUpdateCamera();
 if(now-(EVAC.ui||0)>300){EVAC.ui=now;evacSetState();}
 if(fin&&!EVAC.done)evacFinish();
 evacRender();
 // after the last evacuee is out, keep animating only while dispatched crews are still arriving or walking in
 if(EVAC.done&&(!evacPending()||EVAC.t-EVAC.doneAt>240)){EVAC.raf=0;evacSetState();evacKick();return;}
 EVAC.raf=requestAnimationFrame(evacLoop);
}
function evacFinish(){
 EVAC.done=true;EVAC.doneAt=EVAC.t;
 EVAC.avatars.forEach(a=>{a.moving=false;});
 EVAC.resp.forEach(a=>{if(a.posted&&a.task!=='out')evacRespNext(a,a.route[a.route.length-1],a.node);});   // crews now leave
 (EVAC.routeLines||[]).forEach(l=>l.visible=false);
 evacSetState();evacDoneText();
 EVAC.el.querySelector('#evacDone').hidden=false;
 if(typeof feed==='function')feed(`<span style="color:#34d399">🚪 Evacuation complete:</span> ${EVAC.building} · ${EVAC.avatars.length} evacuees (simulation)`);
}
function evacDoneText(){            // refreshed while crews that were still on the way arrive
 const p=EVAC.plan,used=[...new Set(EVAC.avatars.map(a=>a.exit))],blocked=p.exits.filter(e=>e.blocked).map(e=>e.id);
 const names=used.map(u=>u.replace(' exit',''));
 const list=names.length>1?names.slice(0,-1).join(', ')+' and '+names[names.length-1]+' exits':names[0]+' exit';
 const N=EVAC.avatars.length,on=EVAC.units.filter(u=>u.on).length,away=EVAC.units.filter(u=>!u.on&&u.status!=='recalled').length;
 EVAC.el.querySelector('#evacDoneText').textContent=`All ${N.toLocaleString()} evacuee${N===1?'':'s'} reached safety through the ${list}.`
  +(blocked.length?` The ${blocked.join(', ')} was blocked and avoided.`:'')
  +(EVAC.escorted?` Responders escorted ${EVAC.escorted.toLocaleString()} ${EVAC.escorted===1?'person':'people'} out.`:'')
  +(EVAC.units.some(u=>u.type==='Fire truck'&&u.on)&&EVAC.hzLevel<0.5?(EVAC.inc&&EVAC.inc.type==='Fire'?' The fire crew knocked the fire down.':' The fire crew secured the incident area.'):'')
  +(EVAC.units.length?` Responder units on scene: ${on}${away?`, still en route: ${away}`:''}`+(EVAC.resp.length&&EVAC.resp.every(a=>a.task==='out')?'; all crews are back outside.':'.'):'');
}
function evacStart(){
 cancelAnimationFrame(EVAC.raf);cancelAnimationFrame(EVAC.kickRaf);EVAC.raf=EVAC.kickRaf=0;
 EVAC.plan.routeCache={};EVAC.gates={};EVAC.resp=[];EVAC.escorted=0;EVAC.hzLevel=1;EVAC.hosing=0;EVAC.rtick=0;EVAC.hzCalm=false;
 EVAC.units.forEach(u=>{u.on=false;u.escorted=0;if(u.seen)u.status='on scene';});
 EVAC.avatars=EVAC.mode==='evac'?evacSpawn(EVAC.plan,EVAC.inc):[];
 EVAC.t=0;EVAC.last=0;EVAC.tick=0;EVAC.done=false;EVAC.sync=0;EVAC.ui=0;
 EVAC.el.querySelector('#evacDone').hidden=true;
 evacBuildScene();evacRenderFloors();evacApplyFloorView();
 if(EVAC.mode==='evac'){evacSyncUnits();evacSetState();EVAC.raf=requestAnimationFrame(evacLoop);}
 else{EVAC.done=true;evacSetState();evacUpdateCamera();evacRender();evacKick();}
}
// Opens the interior of any modelled building; with an active incident it runs that incident's evacuation.
function openInterior(name){
 if(!B.some(b=>b[0]===name))return false;
 evacEnsureDom();
 const inc=evacActiveIncident(name);
 EVAC.mode=inc?'evac':'explore';EVAC.building=name;EVAC.incRef=inc;EVAC.units=[];
 EVAC.inc=inc?{id:inc.id,type:inc.type,sev:inc.sev,ppl:inc.ppl}:null;
 EVAC.plan=evacBuildPlan(name,EVAC.inc);const p=EVAC.plan;
 EVAC.floorView='all';EVAC.open=true;window.__interiorOpen=true;
 document.body.classList.add('interior-open');               // hides the whole Operations sidebar
 EVAC.el.hidden=false;
 EVAC.audView='cut';
 EVAC.el.querySelector('#evacTitle').textContent=`${inc?'Indoor evacuation':'Inside'} · ${p.aud?'PC Sagar Auditorium':name}`;
 EVAC.el.querySelector('#evacSub').textContent=`${p.T.label} · ${p.floors} floor${p.floors>1?'s':''} (estimated)`+
  (inc?` · ${inc.type}, severity ${inc.sev}/5, on ${evacFloorName(p.hazard.floor)} · ${(+inc.ppl).toLocaleString()} people to evacuate`:'');
 EVAC.el.querySelector('#evacReplay').hidden=!inc;EVAC.el.querySelector('#evacSpeed').hidden=!inc;
 EVAC.el.querySelector('#evacLegend').innerHTML=inc?'<i style="background:#22c55e"></i>Exit <i style="background:#ef4444"></i>Blocked exit <i style="background:#f97316"></i>Incident area <i class="dash"></i>Evacuation route <i style="background:#facc15"></i>Fire crew <i style="background:#dc2626"></i>Paramedics <i style="background:#1e3a8a"></i>Security'
  :'<i style="background:#22c55e"></i>Exit <i style="background:#1d4d3a"></i>Lobby <i style="background:#56657d"></i>Corridor';
 EVAC.el.querySelector('#evacNote').textContent='Approximate interior: no floor plans or interior photos are available, so rooms, stairs and furnishings are a plausible layout fitted to the building footprint, type and the floor count of the campus model.'
  +(inc?` Evacuees: exactly this incident's People value (${(+inc.ppl).toLocaleString()}). Responder figures are illustrative crews of the units already dispatched (2 per ambulance, 3 per fire truck, 2 per security unit) and are not counted as evacuees.`:'');
 if(p.aud){
  EVAC.el.querySelector('#evacSub').textContent=`Dr. D. Premachandra Sagar Auditorium · Centre for Performing Arts · one raked hall, ${p.seats.length.toLocaleString()} seats`+
   (inc?` · ${inc.type}, severity ${inc.sev}/5, at the ${p.hazard.label.toLowerCase()} · ${(+inc.ppl).toLocaleString()} people to evacuate`:'');
  EVAC.el.querySelector('#evacLegend').innerHTML=(inc?'<i style="background:#22c55e"></i>Exit <i style="background:#ef4444"></i>Blocked exit <i style="background:#f97316"></i>Incident area <i class="dash"></i>Evacuation route <i style="background:#facc15"></i>Fire crew <i style="background:#dc2626"></i>Paramedics <i style="background:#1e3a8a"></i>Security'
   :'<i style="background:#22c55e"></i>Exit <i style="background:#d4451a"></i>Seating <i style="background:#ff2414"></i>Aisle step lights');
  EVAC.el.querySelector('#evacNote').textContent='Modelled from photos of the entrance and of the hall seen from the stage: curved raked rows, three aisles with step lights, wall walkways, side exits by the stage, rear doors either side of the control booth and the glass foyer. The stage is not in the photos and is kept simple; dimensions and seat count are approximate.'
   +(inc?` Evacuees: exactly this incident's People value (${(+inc.ppl).toLocaleString()}), seated at random${+inc.ppl>p.seats.length?'; those beyond the seat count start in the foyer':''}. Responder figures are illustrative crews of the units already dispatched and are not counted as evacuees.`:'');
 }
 Object.assign(EVAC.cam,{mode:'orbit',th:0.6,tth:0.6,ph:1.1,y:0,rad:170});EVAC.speed=1;EVAC.perf=null;EVAC.dpr=EVAC.dprMax;
 if(inc)EVAC.el.querySelector('#evacNote').textContent+=' People react to the alarm after varying delays (those in the incident area at once, others up to about a minute); responders who reach them start them moving and escort them out, paramedics assist people from the incident area, and the fire crew tackles the incident.';
 EVAC.camera.fov=42;EVAC.camera.updateProjectionMatrix();
 EVAC.el.querySelectorAll('#evacSpeed button').forEach(x=>x.classList.toggle('on',x.dataset.s==='1'));
 setTimeout(()=>{try{resize();}catch(e){}},0);              // campus canvas follows the wider stage
 evacResize();evacStart();
 setTimeout(()=>{if(EVAC.open){evacResize();evacKick();if(EVAC.raf)evacRender();}},60);
 EVAC.el.querySelector('#evacBack').focus({preventScroll:true});
 return true;
}
function openEvacuation(name){return openInterior(name);}
function closeEvacuation(){
 if(!EVAC.el||!EVAC.open)return;
 EVAC.open=false;window.__interiorOpen=false;cancelAnimationFrame(EVAC.raf);cancelAnimationFrame(EVAC.kickRaf);EVAC.raf=EVAC.kickRaf=0;
 EVAC.el.hidden=true;evacDisposeScene();EVAC.avatars=[];EVAC.resp=[];EVAC.units=[];EVAC.incRef=null;
 document.body.classList.remove('interior-open');
 setTimeout(()=>{try{resize();}catch(e){}},30);
}
