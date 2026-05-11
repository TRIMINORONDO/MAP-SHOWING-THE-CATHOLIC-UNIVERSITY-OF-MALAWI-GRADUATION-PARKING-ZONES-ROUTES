ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32736").setExtent([732582.004585, 8248824.086231, 733335.918441, 8249295.045014]);
var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });
var format_Demoparking1_1 = new ol.format.GeoJSON();
var features_Demoparking1_1 = format_Demoparking1_1.readFeatures(json_Demoparking1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Demoparking1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Demoparking1_1.addFeatures(features_Demoparking1_1);
var lyr_Demoparking1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Demoparking1_1, 
                style: style_Demoparking1_1,
                popuplayertitle: 'Demo parking 1',
                interactive: true,
                title: '<img src="styles/legend/Demoparking1_1.png" /> Demo parking 1'
            });
var format_Demoparking2_2 = new ol.format.GeoJSON();
var features_Demoparking2_2 = format_Demoparking2_2.readFeatures(json_Demoparking2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Demoparking2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Demoparking2_2.addFeatures(features_Demoparking2_2);
var lyr_Demoparking2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Demoparking2_2, 
                style: style_Demoparking2_2,
                popuplayertitle: 'Demo parking 2',
                interactive: true,
                title: '<img src="styles/legend/Demoparking2_2.png" /> Demo parking 2'
            });
var format_SNIEparkingzone_3 = new ol.format.GeoJSON();
var features_SNIEparkingzone_3 = format_SNIEparkingzone_3.readFeatures(json_SNIEparkingzone_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_SNIEparkingzone_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SNIEparkingzone_3.addFeatures(features_SNIEparkingzone_3);
var lyr_SNIEparkingzone_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SNIEparkingzone_3, 
                style: style_SNIEparkingzone_3,
                popuplayertitle: 'SNIE parking zone',
                interactive: true,
                title: '<img src="styles/legend/SNIEparkingzone_3.png" /> SNIE parking zone'
            });
var format_Parkingzone1_4 = new ol.format.GeoJSON();
var features_Parkingzone1_4 = format_Parkingzone1_4.readFeatures(json_Parkingzone1_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Parkingzone1_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parkingzone1_4.addFeatures(features_Parkingzone1_4);
var lyr_Parkingzone1_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parkingzone1_4, 
                style: style_Parkingzone1_4,
                popuplayertitle: 'Parking zone 1',
                interactive: true,
                title: '<img src="styles/legend/Parkingzone1_4.png" /> Parking zone 1'
            });
var format_parkingzone2_5 = new ol.format.GeoJSON();
var features_parkingzone2_5 = format_parkingzone2_5.readFeatures(json_parkingzone2_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_parkingzone2_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingzone2_5.addFeatures(features_parkingzone2_5);
var lyr_parkingzone2_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingzone2_5, 
                style: style_parkingzone2_5,
                popuplayertitle: 'parking zone 2',
                interactive: true,
                title: '<img src="styles/legend/parkingzone2_5.png" /> parking zone 2'
            });
var format_parkingzone3_6 = new ol.format.GeoJSON();
var features_parkingzone3_6 = format_parkingzone3_6.readFeatures(json_parkingzone3_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_parkingzone3_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingzone3_6.addFeatures(features_parkingzone3_6);
var lyr_parkingzone3_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingzone3_6, 
                style: style_parkingzone3_6,
                popuplayertitle: 'parking zone 3',
                interactive: true,
                title: '<img src="styles/legend/parkingzone3_6.png" /> parking zone 3'
            });
var format_parjingzone4_7 = new ol.format.GeoJSON();
var features_parjingzone4_7 = format_parjingzone4_7.readFeatures(json_parjingzone4_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_parjingzone4_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parjingzone4_7.addFeatures(features_parjingzone4_7);
var lyr_parjingzone4_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parjingzone4_7, 
                style: style_parjingzone4_7,
                popuplayertitle: 'parjing zone 4',
                interactive: true,
                title: '<img src="styles/legend/parjingzone4_7.png" /> parjing zone 4'
            });
var format_parkingzone5_8 = new ol.format.GeoJSON();
var features_parkingzone5_8 = format_parkingzone5_8.readFeatures(json_parkingzone5_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_parkingzone5_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingzone5_8.addFeatures(features_parkingzone5_8);
var lyr_parkingzone5_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingzone5_8, 
                style: style_parkingzone5_8,
                popuplayertitle: 'parking zone 5',
                interactive: true,
                title: '<img src="styles/legend/parkingzone5_8.png" /> parking zone 5'
            });
var format_parkingzone6_9 = new ol.format.GeoJSON();
var features_parkingzone6_9 = format_parkingzone6_9.readFeatures(json_parkingzone6_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_parkingzone6_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingzone6_9.addFeatures(features_parkingzone6_9);
var lyr_parkingzone6_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingzone6_9, 
                style: style_parkingzone6_9,
                popuplayertitle: 'parking zone 6',
                interactive: true,
                title: '<img src="styles/legend/parkingzone6_9.png" /> parking zone 6'
            });
var format_parkingzone7_10 = new ol.format.GeoJSON();
var features_parkingzone7_10 = format_parkingzone7_10.readFeatures(json_parkingzone7_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_parkingzone7_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingzone7_10.addFeatures(features_parkingzone7_10);
var lyr_parkingzone7_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingzone7_10, 
                style: style_parkingzone7_10,
                popuplayertitle: 'parking zone 7',
                interactive: true,
                title: '<img src="styles/legend/parkingzone7_10.png" /> parking zone 7'
            });
var format_CURoads_11 = new ol.format.GeoJSON();
var features_CURoads_11 = format_CURoads_11.readFeatures(json_CURoads_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_CURoads_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CURoads_11.addFeatures(features_CURoads_11);
var lyr_CURoads_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CURoads_11, 
                style: style_CURoads_11,
                popuplayertitle: 'CU Roads',
                interactive: true,
                title: '<img src="styles/legend/CURoads_11.png" /> CU Roads'
            });
var format_parkingzone8_12 = new ol.format.GeoJSON();
var features_parkingzone8_12 = format_parkingzone8_12.readFeatures(json_parkingzone8_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_parkingzone8_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingzone8_12.addFeatures(features_parkingzone8_12);
var lyr_parkingzone8_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingzone8_12, 
                style: style_parkingzone8_12,
                popuplayertitle: 'parking zone 8',
                interactive: true,
                title: '<img src="styles/legend/parkingzone8_12.png" /> parking zone 8'
            });

lyr_OpenTopoMap_0.setVisible(true);lyr_Demoparking1_1.setVisible(true);lyr_Demoparking2_2.setVisible(true);lyr_SNIEparkingzone_3.setVisible(true);lyr_Parkingzone1_4.setVisible(true);lyr_parkingzone2_5.setVisible(true);lyr_parkingzone3_6.setVisible(true);lyr_parjingzone4_7.setVisible(true);lyr_parkingzone5_8.setVisible(true);lyr_parkingzone6_9.setVisible(true);lyr_parkingzone7_10.setVisible(true);lyr_CURoads_11.setVisible(true);lyr_parkingzone8_12.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_Demoparking1_1,lyr_Demoparking2_2,lyr_SNIEparkingzone_3,lyr_Parkingzone1_4,lyr_parkingzone2_5,lyr_parkingzone3_6,lyr_parjingzone4_7,lyr_parkingzone5_8,lyr_parkingzone6_9,lyr_parkingzone7_10,lyr_CURoads_11,lyr_parkingzone8_12];
lyr_Demoparking1_1.set('fieldAliases', {'id': 'id', 'Demo': 'Demo', });
lyr_Demoparking2_2.set('fieldAliases', {'id': 'id', 'Demo': 'Demo', });
lyr_SNIEparkingzone_3.set('fieldAliases', {'id': 'id', 'SNIE': 'SNIE', });
lyr_Parkingzone1_4.set('fieldAliases', {'id': 'id', 'Parking z': 'Parking z', });
lyr_parkingzone2_5.set('fieldAliases', {'id': 'id', 'xx': 'xx', });
lyr_parkingzone3_6.set('fieldAliases', {'id': 'id', 'dd': 'dd', });
lyr_parjingzone4_7.set('fieldAliases', {'id': 'id', 'vv': 'vv', });
lyr_parkingzone5_8.set('fieldAliases', {'id': 'id', 'bb': 'bb', });
lyr_parkingzone6_9.set('fieldAliases', {'id': 'id', 'nn': 'nn', });
lyr_parkingzone7_10.set('fieldAliases', {'id': 'id', 'mm': 'mm', });
lyr_CURoads_11.set('fieldAliases', {'id': 'id', 'kk': 'kk', });
lyr_parkingzone8_12.set('fieldAliases', {'id': 'id', 'tt': 'tt', });
lyr_Demoparking1_1.set('fieldImages', {'id': '', 'Demo': '', });
lyr_Demoparking2_2.set('fieldImages', {'id': '', 'Demo': '', });
lyr_SNIEparkingzone_3.set('fieldImages', {'id': '', 'SNIE': '', });
lyr_Parkingzone1_4.set('fieldImages', {'id': '', 'Parking z': '', });
lyr_parkingzone2_5.set('fieldImages', {'id': '', 'xx': '', });
lyr_parkingzone3_6.set('fieldImages', {'id': '', 'dd': '', });
lyr_parjingzone4_7.set('fieldImages', {'id': '', 'vv': '', });
lyr_parkingzone5_8.set('fieldImages', {'id': '', 'bb': '', });
lyr_parkingzone6_9.set('fieldImages', {'id': '', 'nn': '', });
lyr_parkingzone7_10.set('fieldImages', {'id': '', 'mm': '', });
lyr_CURoads_11.set('fieldImages', {'id': 'TextEdit', 'kk': 'TextEdit', });
lyr_parkingzone8_12.set('fieldImages', {'id': '', 'tt': '', });
lyr_Demoparking1_1.set('fieldLabels', {'id': 'header label - visible with data', 'Demo': 'header label - visible with data', });
lyr_Demoparking2_2.set('fieldLabels', {'id': 'header label - visible with data', 'Demo': 'header label - visible with data', });
lyr_SNIEparkingzone_3.set('fieldLabels', {'id': 'header label - visible with data', 'SNIE': 'header label - visible with data', });
lyr_Parkingzone1_4.set('fieldLabels', {'id': 'header label - visible with data', 'Parking z': 'header label - visible with data', });
lyr_parkingzone2_5.set('fieldLabels', {'id': 'header label - visible with data', 'xx': 'header label - visible with data', });
lyr_parkingzone3_6.set('fieldLabels', {'id': 'header label - visible with data', 'dd': 'header label - visible with data', });
lyr_parjingzone4_7.set('fieldLabels', {'id': 'header label - visible with data', 'vv': 'header label - visible with data', });
lyr_parkingzone5_8.set('fieldLabels', {'id': 'header label - visible with data', 'bb': 'header label - visible with data', });
lyr_parkingzone6_9.set('fieldLabels', {'id': 'header label - visible with data', 'nn': 'header label - visible with data', });
lyr_parkingzone7_10.set('fieldLabels', {'id': 'header label - visible with data', 'mm': 'header label - visible with data', });
lyr_CURoads_11.set('fieldLabels', {'id': 'header label - visible with data', 'kk': 'header label - visible with data', });
lyr_parkingzone8_12.set('fieldLabels', {'id': 'header label - visible with data', 'tt': 'header label - visible with data', });
lyr_parkingzone8_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});