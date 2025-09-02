import { Tree } from '@nx/devkit';
import {
  applicationGenerator,
  E2eTestRunner,
  UnitTestRunner,
} from '@nx/angular/generators';
import { NgAppGeneratorGeneratorSchema } from './schema';

export async function ngAppGeneratorGenerator(
  tree: Tree,
  options: NgAppGeneratorGeneratorSchema
) {
  return applicationGenerator(tree, {
    ...options,
    directory: 'apps/generated-app',
    e2eTestRunner: E2eTestRunner.Cypress,
    unitTestRunner: UnitTestRunner.Jest,
  });
}

export default ngAppGeneratorGenerator;
