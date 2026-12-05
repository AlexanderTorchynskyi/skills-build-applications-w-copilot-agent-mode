import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { Activity, User, Workout } from '../src/models/index.js';
import { suggestWorkouts } from '../src/services/octofitService.js';

let mongo: MongoMemoryServer;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
}, 60_000);

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

beforeEach(async () => {
  await Promise.all([
    Activity.deleteMany({}),
    User.deleteMany({}),
    Workout.deleteMany({}),
  ]);
});

describe('workout suggestions', () => {
  it('does not recommend an unrelated workout when no focus match exists', async () => {
    await User.create({
      name: 'Mona',
      email: 'mona@example.com',
      fitnessGoal: 'mobility',
    });
    await Workout.create({
      title: 'Strength Circuit',
      focus: 'strength',
      minutes: 30,
      difficulty: 'moderate',
    });

    await expect(suggestWorkouts('mona@example.com')).resolves.toEqual([]);
  });
});
