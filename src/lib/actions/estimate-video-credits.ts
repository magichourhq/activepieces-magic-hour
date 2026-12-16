import { HttpMethod } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';
import { magicHourAuth } from '../auth';
import { magicHourApi } from '../common/client';
import { textToVideoAction } from './text-to-video';

export const estimateVideoCreditsAction = createAction({
  auth: magicHourAuth,
  name: 'estimate_video_credits',
  displayName: 'Estimate Video Credits',
  description:
    'Estimate the credits for a video without uploading media, starting a project, or spending credits.',
  props: {
    tool: Property.StaticDropdown({
      displayName: 'Video Action',
      description: 'Match the action and settings you plan to use.',
      required: true,
      options: {
        options: [
          { label: 'Create Video From Image', value: 'image-to-video' },
          { label: 'Create Video From Text', value: 'text-to-video' },
        ],
      },
    }),
    end_seconds: textToVideoAction.props.end_seconds,
    model: textToVideoAction.props.model,
    resolution: textToVideoAction.props.resolution,
    audio: textToVideoAction.props.audio,
  },
  async run(context) {
    const { tool, end_seconds, model, resolution, audio } = context.propsValue;
    return magicHourApi.call({
      apiKey: context.auth.secret_text,
      method: HttpMethod.GET,
      path: '/estimate/video',
      queryParams: {
        tool,
        end_seconds,
        model,
        resolution: resolution || undefined,
        audio,
      },
    });
  },
});
