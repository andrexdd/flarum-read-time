import { extend } from 'flarum/common/extend';
import Icon from 'flarum/common/components/Icon';
import DiscussionListItem from 'flarum/forum/components/DiscussionListItem';
import type Discussion from 'flarum/common/models/Discussion';
import formatReadTime from './formatReadTime';

export default function addReadTimeStat() {
  extend(DiscussionListItem.prototype, 'statsItems', function (items) {
    const discussion = this.attrs.discussion as Discussion & {
      estimatedReadingTime: () => number | null;
    };

    const minutes = discussion.estimatedReadingTime();

    if (!minutes) {
      return;
    }

    items.add(
      'readTime',
      <span className="DiscussionListItem-stat DiscussionListItem-readTime">
        <Icon name="far fa-clock" />
        <span className="DiscussionListItem-stat-label">
          {formatReadTime(minutes, 'discussion_list')}
        </span>
      </span>,
      60
    );
  });
}
