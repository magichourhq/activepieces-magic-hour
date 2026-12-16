# Magic Hour for Activepieces

[![npm](https://img.shields.io/npm/v/@magichourhq/piece-magic-hour)](https://www.npmjs.com/package/@magichourhq/piece-magic-hour)

An installable Activepieces piece for the [Magic Hour API](https://docs.magichour.ai/). It exposes Magic Hour image and video generation to visual workflows and Activepieces MCP agents.

## Actions

- Get the connected account and available credits
- Generate signed source-media upload URLs
- Create images from text
- Edit one or more images
- Estimate video credits before starting a project (requires a newer build than 0.1.5)
- Create videos from an image or text prompt
- Swap faces in photos
- Create talking-photo videos
- Read image, video, or audio project status and download URLs
- Call Magic Hour JSON API endpoints through the custom API action, using a relative path, method, optional query parameters, and JSON body

Generation is asynchronous. For images, videos and audio, pass the returned project ID and the matching media type to **Get Project**.

## Check the cost and retrieve a video

1. In **Estimate Video Credits**, select **Create Video From Image** or **Create Video From Text**. Match the duration, model, resolution and audio settings you plan to use. The [estimate](https://docs.magichour.ai/api-reference/video-projects/estimate-video-credits) uses no credits and does not check your balance or plan eligibility.
2. Check `estimated_credits` against your budget. If Auto Reload is on, the render could trigger a credit pack purchase. Run the matching creation action only after you approve the estimate and any potential purchase.
3. Save the returned `id`. In **Get Project**, choose **Video** and enter that ID. If the video is still processing or the check times out, wait and run **Get Project** again with the same ID. Running the creation action again starts another billable job.
4. When the status is `complete`, use `downloads[0].url`. If the project fails or is canceled, stop and check its status and error details.

## Authentication

Create a key in [Magic Hour API Keys](https://magichour.ai/developer?tab=api-keys). The key is stored as an Activepieces secret and sent only as a bearer token to `https://api.magichour.ai/v1`. Requests enforce TLS certificate verification and do not follow redirects. The custom action accepts JSON only. Arbitrary destinations, custom authorization headers, raw/form-data bodies, binary responses, and proxy settings are not supported.

## Install

Install the [npm package](https://www.npmjs.com/package/@magichourhq/piece-magic-hour) through **Platform Admin -> Catalogue -> Pieces -> Install Piece -> NPM Registry**. Enter `@magichourhq/piece-magic-hour` as the package name and the current version from the npm badge above. This route works on Community Edition. See the [Activepieces piece-management guide](https://www.activepieces.com/docs/admin-guide/guides/manage-pieces).

On editions with private-piece upload enabled, you can instead upload the `.tgz` archive attached to the [latest GitHub release](https://github.com/magichourhq/activepieces-magic-hour/releases/latest) through **Platform Admin -> Pieces -> Install Piece -> Upload File**. Don't use the v0.1.0 archive: it lacks the credential-handling and TLS fixes.

## Development

```bash
yarn install
yarn build
```

To release, bump the version in `package.json` in a PR. Merging it to `main` publishes to npm and creates the GitHub release with the `.tgz` archive.

## License

MIT
