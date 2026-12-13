import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Extension Test Suite', () => {
	test('activates and registers its commands', async () => {
		const extension = vscode.extensions.getExtension('ElectricPants.simple-start');
		assert.ok(extension, 'extension should be installed in the test host');

		await extension.activate();

		const commands = await vscode.commands.getCommands(true);
		for (const command of [
			'simple-start.openStartPage',
			'simple-start.selectProjectsRoot',
			'simple-start.refreshStartPage'
		]) {
			assert.ok(commands.includes(command), `${command} should be registered`);
		}
	});
});
