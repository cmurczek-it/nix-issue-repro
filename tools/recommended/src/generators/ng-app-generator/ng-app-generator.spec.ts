import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import { Tree, readProjectConfiguration } from '@nx/devkit';

import { ngAppGeneratorGenerator } from './ng-app-generator';
import { NgAppGeneratorGeneratorSchema } from './schema';

describe('ng-app-generator generator', () => {
  let tree: Tree;
  const options: NgAppGeneratorGeneratorSchema = { name: 'test' };

  beforeEach(() => {
    tree = createTreeWithEmptyWorkspace();
    tree.write('.gitignore', '');
  });

  it('should run successfully', async () => {
    await ngAppGeneratorGenerator(tree, options);
    const config = readProjectConfiguration(tree, 'test');
    expect(config).toBeDefined();
  });
});
