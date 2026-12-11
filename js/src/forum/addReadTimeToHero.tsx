import { extend } from 'flarum/common/extend';
import Icon from 'flarum/common/components/Icon';
import DiscussionHero from 'flarum/forum/components/DiscussionHero';
import type Discussion from 'flarum/common/models/Discussion';
import formatReadTime from './formatReadTime';

export default function addReadTimeToHero() {
  extend(DiscussionHero.prototype, 'items', function (items) {
    const discussion = this.attrs.discussion as Discussion & {
      estimatedReadingTime: () => number | null;
    };

    const minutes = discussion.estimatedReadingTime();

    if (!minutes) {
      return;
    }

    items.add(
      'readTime',
      <span className="DiscussionHero-readTime">
        <Icon name="far fa-clock" />
        {formatReadTime(minutes, 'hero')}
      </span>,
      5
    );
  });
}
