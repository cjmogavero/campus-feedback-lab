# Campus Feedback Lab

**[Try the classifier](https://cjmogavero.github.io/campus-feedback-lab/)** · [View the model and examples](./index.html) · [Run the checks](./model.test.cjs)

A student club gets feedback after a workshop. Which comments should go to the people planning the schedule, choosing a venue, or developing the content? This browser experiment trains a small text classifier and shows every prediction it gets wrong.

## Try it in a workshop

1. Choose **Tricky one**. The speaker should go deeper is a comment about content, but the model sends it to the venue team.
2. Open the training examples and look for “speaker.” The only example containing it is about hearing someone in a room.
3. Replace the comment with “Show more examples of prompts.” Compare the words the model recognizes. Then try “I was freezing in there” and see when it asks for human review.

## Evaluation

The data is fictional. There are 12 training comments and 6 separate test comments per topic. The test labels are for scoring only. The classifier never trains on them. All 18 predictions are visible in the demo.

| Method | Correct | Incorrect | Sent to review | Accuracy including skips |
| --- | ---: | ---: | ---: | ---: |
| Always choose Schedule | 6 | 12 | 0 | 33.3% |
| Multinomial naive Bayes | 13 | 3 | 2 | 72.2% |

These numbers describe a single small, hand-authored example set. Several comments could reasonably belong to more than one team. The results do not predict performance on actual student data.

## Implementation

The model lowercases English text, extracts alphabetic tokens, removes common words and counts tokens by topic. Each topic starts with an equal prior. For each familiar word, the classifier adds the log of its add-one-smoothed probability under each topic. It normalizes the resulting scores for display. An exact tie or no recognized words sends the comment to review. The bars are model scores, not calibrated confidence.

Training and inference run in the browser. There are no API calls, tracking scripts or saved comments. This is a classical machine learning demo built with AI assistance. It uses no hosted language model or university data.

## Reproduce locally

Download the repository and open `index.html` in a browser. Run `node --test model.test.cjs` with Node.js 20 or later. No packages or build step are required. The tests exercise the model from the page itself, check the split, and reproduce the score above.
