import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assetUrl,
  buildWhatsAppUrl,
  filterFaqs,
  recommendProgram,
  validateInquiry,
} from './fisiozannaLogic';

test('assetUrl creates relative GitHub Pages compatible path', () => {
  assert.equal(assetUrl('image_e1b4bf09.png'), './assets/aistudio/image_e1b4bf09.png');
  assert.equal(assetUrl('/image_e1b4bf09.png'), './assets/aistudio/image_e1b4bf09.png');
});

test('recommendProgram returns appropriate tier for different clinical combinations', () => {
  const esencial = recommendProgram({
    goal: 'mantenimiento',
    tolerance: 'baja',
    availability: '1_dia',
  });
  assert.equal(esencial.id, 'esencial');
  assert.equal(esencial.sessions, 4);

  const elite = recommendProgram({
    goal: 'intensivo',
    tolerance: 'alta',
    availability: 'diario',
  });
  assert.equal(elite.id, 'elite');
  assert.equal(elite.sessions, 20);

  const cappedByAvailability = recommendProgram({
    goal: 'intensivo',
    tolerance: 'alta',
    availability: '1_dia',
  });
  assert.equal(cappedByAvailability.id, 'activa');

  const cappedByTolerance = recommendProgram({
    goal: 'intensivo',
    tolerance: 'baja',
    availability: 'diario',
  });
  assert.equal(cappedByTolerance.id, 'impulso');
});

test('filterFaqs filters by category and ignores Spanish accents in search', () => {
  const parking = filterFaqs('todos', 'estacionamiento');
  assert.equal(parking.length, 1);
  assert.match(parking[0].answer, /\$5\.00 pesos/);

  const insurance = filterFaqs('administracion', 'poliza');
  assert.equal(insurance.length, 0);

  const mapfre = filterFaqs('administracion', 'Mapfre');
  assert.equal(mapfre.length, 1);

  const anclaje = filterFaqs('asistencia', 'urgencia medica');
  assert.equal(anclaje.length, 1);
  assert.equal(anclaje[0].id, 'urgencia-medica');
});

test('validateInquiry catches missing or invalid fields and accepts valid data', () => {
  const emptyErrors = validateInquiry({
    parentName: '',
    phone: '123',
    childAge: '22',
    focusArea: 'Enfoque Motor',
    programInterest: 'Activa (8 sesiones)',
    hasInsurance: 'No',
    message: '',
  });
  assert.ok(emptyErrors.parentName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.childAge);

  const validErrors = validateInquiry({
    parentName: 'María López',
    phone: '222 362 6867',
    childAge: '5',
    focusArea: 'Enfoque Motor',
    programInterest: 'Avanza (10 sesiones)',
    hasInsurance: 'GNP',
    message: 'Busco valoración inicial',
  });
  assert.deepEqual(validErrors, {});
});

test('buildWhatsAppUrl encodes message to Fisiozanna WhatsApp number', () => {
  const url = buildWhatsAppUrl({
    parentName: 'Ana Torres',
    phone: '2223626867',
    childAge: '4',
    focusArea: 'Enfoque Sensorial',
    programInterest: 'Impulso (12 sesiones)',
    hasInsurance: 'Mapfre',
    message: 'Horario vespertino',
  });
  assert.ok(url.startsWith('https://wa.me/522223626867?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Ana Torres/);
  assert.match(decoded, /Enfoque Sensorial/);
  assert.match(decoded, /Mapfre/);
});
