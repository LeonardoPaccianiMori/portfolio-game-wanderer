import assert from 'node:assert/strict';
import test from 'node:test';

import { Body, PhysicsEngine, Vector3 } from '../src/physics.js';


const closeTo = (actual, expected, tolerance = 1e-10) => {
    assert.ok(
        Math.abs(actual - expected) <= tolerance,
        `expected ${actual} to be within ${tolerance} of ${expected}`
    );
};


test('Vector3 implements basic immutable vector operations', () => {
    const first = new Vector3(1, 2, 3);
    const second = new Vector3(4, -2, 1);

    assert.deepEqual(first.add(second), new Vector3(5, 0, 4));
    assert.deepEqual(first.sub(second), new Vector3(-3, 4, 2));
    assert.deepEqual(first.cross(second), new Vector3(8, 11, -10));
    assert.equal(first.dot(second), 3);
    assert.deepEqual(first, new Vector3(1, 2, 3));
});


test('pairwise gravity produces equal and opposite forces', () => {
    const engine = new PhysicsEngine();
    engine.useQuadrupole = false;
    const first = new Body(new Vector3(0, 0, 0), new Vector3(), 2, 0.1);
    const second = new Body(new Vector3(10, 0, 0), new Vector3(), 3, 0.1);
    engine.addBody(first);
    engine.addBody(second);

    const [firstAcceleration, secondAcceleration] = engine.computeAccelerations();

    closeTo(firstAcceleration.x, 0.03);
    closeTo(secondAcceleration.x, -0.02);
    closeTo(first.mass * firstAcceleration.x + second.mass * secondAcceleration.x, 0);
    closeTo(firstAcceleration.y, 0);
    closeTo(secondAcceleration.z, 0);
});


test('center of mass is mass weighted', () => {
    const engine = new PhysicsEngine();
    engine.addBody(new Body(new Vector3(-2, 0, 0), new Vector3(), 1, 0.1));
    engine.addBody(new Body(new Vector3(2, 4, 0), new Vector3(), 3, 0.1));

    assert.deepEqual(engine.getCenterOfMass(), new Vector3(1, 3, 0));
});


test('collision merging conserves total mass and linear momentum', () => {
    const engine = new PhysicsEngine();
    const first = new Body(new Vector3(0, 0, 0), new Vector3(1, 0, 0), 2, 1, '#ff0000');
    const second = new Body(new Vector3(1, 0, 0), new Vector3(-1, 0, 0), 3, 1, '#0000ff');
    engine.addBody(first);
    engine.addBody(second);

    engine.handleCollisions();

    assert.equal(engine.bodies.length, 1);
    const merged = engine.bodies[0];
    closeTo(merged.mass, 5);
    closeTo(merged.velocity.x * merged.mass, -1);
    closeTo(merged.radius, Math.cbrt(2));
});


test('leapfrog integration keeps a simple orbit numerically bounded', () => {
    const engine = new PhysicsEngine();
    engine.useQuadrupole = false;
    engine.dt = 0.001;
    const orbitalSpeed = Math.sqrt(0.5);
    engine.addBody(new Body(
        new Vector3(-0.5, 0, 0),
        new Vector3(0, -orbitalSpeed, 0),
        1,
        0.01
    ));
    engine.addBody(new Body(
        new Vector3(0.5, 0, 0),
        new Vector3(0, orbitalSpeed, 0),
        1,
        0.01
    ));
    const initialEnergy = engine.getTotalEnergy();

    for (let step = 0; step < 10_000; step += 1) {
        engine.integrateLeapfrog(engine.dt);
    }

    closeTo(engine.getCenterOfMass().mag(), 0, 1e-10);
    assert.ok(Math.abs(engine.getTotalEnergy() - initialEnergy) < 1e-6);
});
