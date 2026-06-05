var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_building_1 = new ol.format.GeoJSON();
var features_building_1 = format_building_1.readFeatures(json_building_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_1.addFeatures(features_building_1);
var lyr_building_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_1, 
                style: style_building_1,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_1.png" /> building'
            });
var format_building_2 = new ol.format.GeoJSON();
var features_building_2 = format_building_2.readFeatures(json_building_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_2.addFeatures(features_building_2);
var lyr_building_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_2, 
                style: style_building_2,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_2.png" /> building'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_building_1.setVisible(true);lyr_building_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_building_1,lyr_building_2];
lyr_building_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', });
lyr_building_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'school:type_idn': 'school:type_idn', 'parking': 'parking', 'rating': 'rating', 'substation': 'substation', 'power': 'power', 'layer': 'layer', 'healthcare': 'healthcare', 'addr:housenumber': 'addr:housenumber', 'office': 'office', 'admin_level': 'admin_level', 'toilets:unisex': 'toilets:unisex', 'toilets:access': 'toilets:access', 'toilets': 'toilets', 'shop': 'shop', 'operator': 'operator', 'name:ja': 'name:ja', 'name:id': 'name:id', 'brand:wikipedia': 'brand:wikipedia', 'brand:wikidata': 'brand:wikidata', 'brand': 'brand', 'air_conditioning': 'air_conditioning', 'name:etymology:wikipedia': 'name:etymology:wikipedia', 'name:etymology:wikidata': 'name:etymology:wikidata', 'name:en': 'name:en', 'sport': 'sport', 'leisure': 'leisure', 'website': 'website', 'internet_access:fee': 'internet_access:fee', 'check_date': 'check_date', 'smoking': 'smoking', 'opening_hours': 'opening_hours', 'internet_access': 'internet_access', 'cuisine': 'cuisine', 'wheelchair': 'wheelchair', 'height': 'height', 'description': 'description', 'addr:street': 'addr:street', 'religion': 'religion', 'amenity': 'amenity', 'addr:city': 'addr:city', 'operator:type': 'operator:type', 'nohousenumber': 'nohousenumber', 'name': 'name', 'type': 'type', 'capacity:persons': 'capacity:persons', 'building:structure': 'building:structure', 'building:roof': 'building:roof', 'building:material': 'building:material', 'building:levels': 'building:levels', 'building:floor': 'building:floor', 'building:condition': 'building:condition', 'backup_generator': 'backup_generator', 'addr:full': 'addr:full', 'access:roof': 'access:roof', });
lyr_building_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', });
lyr_building_2.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'school:type_idn': '', 'parking': '', 'rating': '', 'substation': '', 'power': '', 'layer': '', 'healthcare': '', 'addr:housenumber': '', 'office': '', 'admin_level': '', 'toilets:unisex': '', 'toilets:access': '', 'toilets': '', 'shop': '', 'operator': '', 'name:ja': '', 'name:id': '', 'brand:wikipedia': '', 'brand:wikidata': '', 'brand': '', 'air_conditioning': '', 'name:etymology:wikipedia': '', 'name:etymology:wikidata': '', 'name:en': '', 'sport': '', 'leisure': '', 'website': '', 'internet_access:fee': '', 'check_date': '', 'smoking': '', 'opening_hours': '', 'internet_access': '', 'cuisine': '', 'wheelchair': '', 'height': '', 'description': '', 'addr:street': '', 'religion': '', 'amenity': '', 'addr:city': '', 'operator:type': '', 'nohousenumber': '', 'name': '', 'type': '', 'capacity:persons': '', 'building:structure': '', 'building:roof': '', 'building:material': '', 'building:levels': '', 'building:floor': '', 'building:condition': '', 'backup_generator': '', 'addr:full': '', 'access:roof': '', });
lyr_building_1.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', });
lyr_building_2.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'inline label - visible with data', 'osm_type': 'inline label - visible with data', 'building': 'no label', 'school:type_idn': 'no label', 'parking': 'no label', 'rating': 'no label', 'substation': 'no label', 'power': 'no label', 'layer': 'no label', 'healthcare': 'no label', 'addr:housenumber': 'no label', 'office': 'no label', 'admin_level': 'no label', 'toilets:unisex': 'no label', 'toilets:access': 'no label', 'toilets': 'no label', 'shop': 'no label', 'operator': 'no label', 'name:ja': 'no label', 'name:id': 'no label', 'brand:wikipedia': 'no label', 'brand:wikidata': 'no label', 'brand': 'no label', 'air_conditioning': 'no label', 'name:etymology:wikipedia': 'no label', 'name:etymology:wikidata': 'no label', 'name:en': 'no label', 'sport': 'no label', 'leisure': 'no label', 'website': 'no label', 'internet_access:fee': 'no label', 'check_date': 'no label', 'smoking': 'no label', 'opening_hours': 'no label', 'internet_access': 'no label', 'cuisine': 'no label', 'wheelchair': 'no label', 'height': 'no label', 'description': 'no label', 'addr:street': 'no label', 'religion': 'no label', 'amenity': 'no label', 'addr:city': 'no label', 'operator:type': 'no label', 'nohousenumber': 'no label', 'name': 'no label', 'type': 'no label', 'capacity:persons': 'no label', 'building:structure': 'no label', 'building:roof': 'no label', 'building:material': 'no label', 'building:levels': 'no label', 'building:floor': 'no label', 'building:condition': 'no label', 'backup_generator': 'no label', 'addr:full': 'no label', 'access:roof': 'no label', });
lyr_building_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});