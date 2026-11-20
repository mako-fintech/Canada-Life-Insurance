export default (config) => {
  /**
   * @function config.logTransform - Transforms server log messages. Empty messages get ignored
   * @param {String} msg - Message coming from the server
   * @param {String} logLevel - Log level configured in the command
   * @param {message|subMessage} messageLevel - Message level
   * @param {INFO|WARN|ERROR|SUCCESS} messageStatus - Message status
   * @return {String} - returns the message that should be logged (if any)
   */
  // config.logTransform = (msg, logLevel, messageLevel, messageStatus) => msg;

  // Fragment inclusion hooks

  /**
   * @function config.fragmentInclusionHooks.fragmentInclusionTransform - Transforms fragment inclusions
   * @param {fragment_inclusion} fragmentInclusion - A fragment_inclusion field
   * @return {fragment_inclusion} - returns the modified fragment_inclusion
   */
  // config.fragmentInclusionHooks.fragmentInclusionTransform = (fragmentInclusion) => fragmentInclusion;

  // Fragment hooks run before and after each fragment compiles

  /**
   * @function preCompileFragmentTransform - Transforms fragments before compilation
   * @param {schema} fragment - A pre compiled fragment schema
   * @param {fragment_inclusion} fragmentInclusion - The fragment_inclusion field used to call the fragment
   * @return {schema} - returns the modified pre compiled fragment schema
   */
  // config.fragmentHooks.preCompileFragmentTransform = (fragment, fragmentInclusion) => fragment;

  /**
   * @function config.fragmentHooks.postCompileFragmentTransform - Transforms fragments after compilation
   * @param {schema} fragment - A pre compiled fragment schema
   * @param {fragment_inclusion} fragmentInclusion - The fragment_inclusion field used to call the fragment
   * @return {schema} - returns the modified pre compiled fragment schema
   */
  // config.fragmentHooks.postCompileFragmentTransform = (fragment, fragmentInclusion) => fragment;

  // Schema hooks run before and after the whole schema compiles

  /**
   * @function config.schemaHooks.preCompileSchemaTransform - Transforms schema before fragment compilation
   * @param {schema} schema - The pre compiled schema
   * @param {String} schemaPath - The full path of to the schema (defined in the config.yml file)
   * @return {schema} - The altered pre compiled schema
   */
  // config.schemaHooks.preCompileSchemaTransform = (schema, schemaPath) => schema;

  /**
   * @function config.schemaHooks.postCompileSchemaTransform - Transforms schema after fragment compilation
   * @param {schema} compiledSchema - The schema after all fragments have been compiled
   * @param {String} schemaPath - The full path of to the schema (defined in the config.yml file)
   * @return {schema} - The altered compiled schema
   * @warning - DO NOT ADD FRAGMENTS USING THIS FUNCTION.
   */
  // config.schemaHooks.postCompileSchemaTransform = (compiledSchema, schemaPath) => compiledSchema;

  // Command hooks

  /**
   * @function config.commandHooks.build.onStart - Runs at the start of building logic
   * @return {void}
   */
  // config.commandHooks.build.onStart = () => {};

  /**
   * @function config.commandHooks.build.onFinish - Runs at the end of building logic
   * @return {void}
   */
  // config.commandHooks.build.onFinish = () => {};

  /**
   * @function config.commandHooks.deploy.onStart - Runs at the start of deployment logic
   * @return {void}
   */
  // config.commandHooks.deploy.onStart = () => {};

  /**
   * @function config.commandHooks.deploy.onFinish - Runs at the end of deploying logic
   * @param {Object} deploymentData - Deployment Output Data with additional context
   *                                  Context contains the status of the deployment
   * @return {void}
   */
  // config.commandHooks.deploy.onFinish = (deploymentData) => {
  //   // Don't run the hook if deployment failed
  //   if (deploymentData?.context?.status !== "SUCCESS") return;
  //   // Add post deployment logic here};
  // }

  return config;
};
