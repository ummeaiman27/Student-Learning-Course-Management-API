const express = require('express');

const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');

const {
    createSubmission,
    getAssignmentSubmissions,
    reviewSubmission,
    getMyResults
} = require('../controllers/submissionController');

const {
    createSubmissionSchema,
    assignmentIdParamSchema,
    reviewSubmissionSchema,
    submissionIdParamSchema
} = require('../validators/submissionValidator');

router.post(
    '/:assignmentId/submissions',
    authMiddleware,
    roleMiddleware('student'),
    validateMiddleware(assignmentIdParamSchema, 'params'),
    validateMiddleware(createSubmissionSchema),
    createSubmission
);

router.get(
    '/:assignmentId/submissions',
    authMiddleware,
    roleMiddleware('instructor', 'admin'),
    validateMiddleware(assignmentIdParamSchema, 'params'),
    getAssignmentSubmissions
);

router.patch(
    '/submissions/:submissionId/review',
    authMiddleware,
    roleMiddleware('instructor', 'admin'),
    validateMiddleware(submissionIdParamSchema, 'params'),
    validateMiddleware(reviewSubmissionSchema),
    reviewSubmission
);

router.get(
    '/users/my-results',
    authMiddleware,
    roleMiddleware('student'),
    getMyResults
);

module.exports = router;