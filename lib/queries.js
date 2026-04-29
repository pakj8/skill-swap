import { gql } from "@apollo/client";

// ─── Auth ─────────────────────────────────────────────────
export const CREATE_PROFILE = gql`
  mutation CreateProfile($profileInput: profileInput) {
    createProfile(profileInput: $profileInput) {
      token
      user {
        id
        name
        email
        universityDomain
        credits
        onboardingCompleted
        onboardingStep
      }
    }
  }
`;

export const LOGIN = gql`
  mutation Login($profileInput: profileInput) {
    login(profileInput: $profileInput) {
      token
      user {
        id
        name
        email
        universityDomain
        credits
        onboardingCompleted
      }
    }
  }
`;

// ─── Profile ──────────────────────────────────────────────
export const GET_ME = gql`
  query GetMe {
    me {
      id
      name
      email
      universityDomain
      bio
      year
      department
      avatarUrl
      linkedinUrl
      credits
      weeklyCreditsEarned
      rating
      totalRatings
      totalSessionsTaught
      totalSessionsLearned
      onboardingCompleted
      onboardingStep
      isVerified
      skillsOffered {
        name
        category
      }
      skillsWanted {
        name
        category
      }
    }
  }
`;

export const GET_USER = gql`
  query GetUser($id: ID!) {
    getUser(id: $id) {
      id
      name
      email
      universityDomain
      bio
      year
      department
      avatarUrl
      credits
      rating
      totalRatings
      totalSessionsTaught
      totalSessionsLearned
      skillsOffered {
        name
        category
      }
      skillsWanted {
        name
        category
      }
    }
  }
`;

export const UPDATE_PROFILE = gql`
  mutation UpdateProfile($profileInput: profileInput) {
    updateProfile(profileInput: $profileInput) {
      id
      name
      bio
      year
      department
      avatarUrl
      linkedinUrl
      skillsOffered {
        name
        category
      }
      skillsWanted {
        name
        category
      }
    }
  }
`;

// ─── Matching ─────────────────────────────────────────────
export const GET_MATCHES = gql`
  query GetMatches {
    getMatches {
      matchScore
      canTeachYou
      youCanTeachThem
      user {
        id
        name
        email
        universityDomain
        rating
        totalRatings
        totalSessionsTaught
        bio
        department
        year
        skillsOffered {
          name
          category
        }
        skillsWanted {
          name
          category
        }
      }
    }
  }
`;

// ─── Sessions ─────────────────────────────────────────────
export const BOOK_SESSION = gql`
  mutation BookSession(
    $teacherId: ID!
    $skill: String!
    $category: String!
    $durationHours: Float!
    $scheduledAt: String!
    $location: String
    $meetLink: String
  ) {
    bookSession(
      teacherId: $teacherId
      skill: $skill
      category: $category
      durationHours: $durationHours
      scheduledAt: $scheduledAt
      location: $location
      meetLink: $meetLink
    ) {
      success
      message
      creditsLocked
      session {
        id
        skill
        status
        scheduledAt
        durationHours
        creditsAtStake
        teacher {
          id
          name
        }
        learner {
          id
          name
        }
      }
    }
  }
`;

export const GET_MY_SESSIONS = gql`
  query GetMySessions($role: String, $status: String) {
    mySessions(role: $role, status: $status) {
      id
      skill
      category
      durationHours
      creditsAtStake
      scheduledAt
      location
      meetLink
      status
      creditsLocked
      creditsTransferred
      teacherConfirmed
      learnerConfirmed
      confirmationDeadline
      topicsCovered
      teacherRating
      learnerRating
      learnerReview
      createdAt
      teacher {
        id
        name
        email
        rating
      }
      learner {
        id
        name
        email
      }
    }
  }
`;

export const ACCEPT_SESSION = gql`
  mutation AcceptSession($sessionId: ID!) {
    acceptSession(sessionId: $sessionId) {
      id
      status
    }
  }
`;

export const CONFIRM_SESSION = gql`
  mutation ConfirmSession(
    $sessionId: ID!
    $topicsCovered: [String!]
    $rating: Int
    $review: String
  ) {
    confirmSession(
      sessionId: $sessionId
      topicsCovered: $topicsCovered
      rating: $rating
      review: $review
    ) {
      success
      message
      creditsEarned
      session {
        id
        status
        teacherConfirmed
        learnerConfirmed
        creditsTransferred
      }
    }
  }
`;

export const CANCEL_SESSION = gql`
  mutation CancelSession($sessionId: ID!) {
    cancelSession(sessionId: $sessionId) {
      id
      status
    }
  }
`;

export const GET_PENDING_CONFIRMATIONS = gql`
  query GetPendingConfirmations {
    pendingConfirmations {
      id
      skill
      durationHours
      creditsAtStake
      scheduledAt
      confirmationDeadline
      teacherConfirmed
      learnerConfirmed
      teacher {
        id
        name
      }
      learner {
        id
        name
      }
    }
  }
`;

export const GET_CREDIT_HISTORY = gql`
  query GetCreditHistory {
    myCreditHistory {
      id
      type
      amount
      balanceBefore
      balanceAfter
      description
      createdAt
      session {
        id
        skill
        teacher {
          id
          name
        }
        learner {
          id
          name
        }
      }
    }
  }
`;
