import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import type { PageId } from "./PublicPageRoutes";

type PageSection = {
  title: string;
  paragraphs: string[];
  path?: string;
  images?: {
    src: string;
    alt: string;
    caption: string;
  }[];
};

type PublicPageContent = {
  title: string;
  introduction: string;
  sections: PageSection[];
};

const pages: Record<PageId, PublicPageContent> = {
  features: {
    title: "HiveChat features",
    introduction:
      "HiveChat brings conversations into focused rooms, whether you are catching up with a group or coordinating with a team. These tools are designed to make it easier to follow a conversation and share context.",
    sections: [
      {
        title: "Live conversations",
        paragraphs: [
          "Messages appear in the room as people send them, so participants can respond while a discussion is happening. Typing indicators help show when another participant is composing a message; they are a small signal, not a promise that a message will arrive or that someone is available.",
          "Emoji reactions and emoji in messages add a lightweight way to acknowledge a point or express tone. They complement written messages rather than replacing clear explanations when a decision or instruction matters.",
        ],
      },
      {
        title: "Rooms for different groups",
        paragraphs: [
          "Create a room for a particular project, event, interest, or group of friends. Public rooms can be discovered and joined by other users. Private rooms require the room password to join, so share that password only with people you intend to invite.",
          "A room gives its participants a shared place to talk instead of scattering a discussion across unrelated conversations. Choose a clear room name and tell invitees what the room is for so people can decide whether it is the right space.",
        ],
      },
      {
        title: "Share files in context",
        paragraphs: [
          "Upload a file from the chat composer to share it with the room. Keeping a document or image alongside the conversation can make it easier for participants to understand what a message refers to. Only share content you have permission to distribute, and avoid sending sensitive information unless you have considered who can access that room.",
          "For details about uploads and practical limits, read the File Sharing page. HiveChat does not publish a universal maximum file size in the app, and actual upload limits can depend on the service configuration.",
        ],
      },
    ],
  },
  rooms: {
    title: "Chat rooms",
    introduction:
      "A HiveChat room is a shared conversation space. Use separate rooms to keep different groups and topics easier to follow.",
    sections: [
      {
        title: "Public rooms",
        paragraphs: [
          "Public rooms are intended for conversations that other HiveChat users may discover and join. Use a descriptive name and keep the room welcoming and relevant to its stated topic. Do not treat a public conversation as a private channel.",
          "Before posting, consider that room participants may see and retain what you share. Avoid posting private contact information, passwords, financial details, or content belonging to someone else without permission.",
        ],
      },
      {
        title: "Private rooms",
        paragraphs: [
          "A private room is password-protected at join time. Give the room name and password directly to intended participants, and avoid reposting the password in a public place. Anyone who receives the password may be able to request access, so share it thoughtfully.",
          "A password is a way to control joining, not a guarantee that every participant is trustworthy or that shared content cannot be copied. Use good judgment about what you post and who you invite.",
        ],
      },
      {
        title: "Starting a useful room",
        paragraphs: [
          "A little setup improves a room quickly: choose a specific name, agree on what belongs there, and make it easy for participants to ask questions. For a team, use one room per active project or topic rather than creating a room for every small update. For a community, establish clear expectations and a contact route for concerns.",
        ],
      },
    ],
  },
  "file-sharing": {
    title: "File sharing in HiveChat",
    introduction:
      "Share documents and images with people in the room by attaching a file to a chat message. Files should be relevant to the conversation and appropriate for every room participant.",
    sections: [
      {
        title: "How uploads work",
        paragraphs: [
          "In a chat room, use the attachment control beside the message composer and select the file you want to send. The file is uploaded through HiveChat's configured file-storage service, and a message is created so participants can find it in the room conversation.",
          "The upload control may accept files that the deployed service cannot process if they exceed a hosting limit. HiveChat does not currently display a fixed maximum file size, so there is no universal limit we can accurately promise here. If an upload fails, try a smaller file or contact support with the error and approximate file size.",
        ],
      },
      {
        title: "Share safely",
        paragraphs: [
          "Check the file before sending it: confirm it is the intended version, does not contain information you did not mean to share, and is suitable for the room. You are responsible for having the rights and permission needed to distribute the material.",
          "Room membership matters. A file shared in a public room may be visible to a broad audience, while a private room's password only limits who can join; it does not prevent an invited participant from saving or forwarding a file.",
        ],
      },
      {
        title: "If something goes wrong",
        paragraphs: [
          "If an upload does not finish, check your connection and try again with a smaller file. Do not repeatedly upload sensitive or very large files to test the system. For help, email contact@hivechat.me and include a description of the issue. Do not include passwords or private file contents in your support message.",
        ],
      },
    ],
  },
  faqs: {
    title: "Frequently asked questions",
    introduction:
      "Answers to common questions about creating rooms, sharing files, and using HiveChat responsibly.",
    sections: [
      {
        title: "How do chat rooms work?",
        paragraphs: [
          "A room is a shared conversation where its participants can exchange messages, see typing indicators, react with emoji, and share files. Create separate rooms for different groups or topics to keep conversations organized.",
        ],
      },
      {
        title: "What is the difference between public and private rooms?",
        paragraphs: [
          "Public rooms are available for HiveChat users to discover and join. Private rooms require a password when joining. Share a private room's password only with people you intend to invite.",
        ],
      },
      {
        title: "How do I join a private room?",
        paragraphs: [
          "Choose the room in the app and provide its password when prompted. If you do not have the password, ask the person who invited you; HiveChat cannot infer or disclose it.",
        ],
      },
      {
        title: "Is HiveChat free?",
        paragraphs: [
          "HiveChat is currently available to use without a stated subscription or purchase flow. Availability and service features may change, so check the app for current information before relying on it for ongoing work.",
        ],
      },
      {
        title: "Can I share files?",
        paragraphs: [
          "Yes. Use the attachment control in a room to upload a file for the conversation. Share only files you are allowed to distribute and consider who can access the room.",
        ],
      },
      {
        title: "What is the file size limit?",
        paragraphs: [
          "The app does not state a fixed maximum file size. The effective limit may depend on the deployed server and storage provider. If an upload fails, try a smaller file or contact contact@hivechat.me with the approximate size and error.",
        ],
      },
      {
        title: "How do I report a user or inappropriate content?",
        paragraphs: [
          "HiveChat does not currently show an in-app reporting workflow. Email contact@hivechat.me with the room name, a description of the concern, and relevant context. Do not send passwords or unnecessary sensitive information.",
        ],
      },
      {
        title: "Are private rooms completely confidential?",
        paragraphs: [
          "Private rooms require a password to join, but this is not a guarantee of confidentiality. Participants may copy or share messages and files. Do not post secrets or information you are not comfortable sharing with every room member.",
        ],
      },
      {
        title: "How do I get help or contact HiveChat?",
        paragraphs: [
          "Email contact@hivechat.me and describe what you were trying to do, what happened, and (if relevant) the room name. Never include your password or authentication tokens in an email.",
        ],
      },
    ],
  },
  about: {
    title: "About HiveChat",
    introduction:
      "HiveChat is a room-based messaging app for people who want a straightforward place to talk, coordinate, and share useful files.",
    sections: [
      {
        title: "Why HiveChat exists",
        paragraphs: [
          "Conversations often start in one place and quickly become difficult to follow: an update is separated from the file it describes, different groups share one crowded thread, and people are unsure where to ask the next question. HiveChat was built around a simple idea: give each group or topic a room, then keep messages and shared context together.",
          "The app brings together real-time chat, public and password-protected rooms, typing indicators, emoji reactions, and file uploads. These are practical building blocks for a community discussion, a small project group, or a casual conversation. They are not a replacement for careful moderation, clear team processes, or tools designed for regulated or confidential information.",
        ],
      },
      {
        title: "A practical, evolving product",
        paragraphs: [
          "HiveChat is being developed as a focused communication tool. We aim to make the basic path—from finding or creating a room to contributing to its conversation—easy to understand. We also want the product's public information to explain its current capabilities and limitations plainly, rather than promising features that are not available.",
          "If you have a question, encounter a problem, or want to suggest an improvement, contact us at contact@hivechat.me. Feedback helps us understand what people need from a small, room-first chat app.",
        ],
      },
    ],
  },
  contact: {
    title: "Contact HiveChat",
    introduction:
      "For support questions, feedback, or concerns about content or conduct, email the HiveChat team.",
    sections: [
      {
        title: "Email",
        paragraphs: [
          "Write to contact@hivechat.me. Include a short description of what you were trying to do, what happened, and the room name if it is relevant. For an upload issue, include the approximate file size and any displayed error message.",
          "Please do not email your password, authentication tokens, payment details, or the contents of a private file. If you are reporting a concern about a message, include only the context needed to identify it.",
        ],
      },
      {
        title: "Reporting a concern",
        paragraphs: [
          "HiveChat currently does not provide an in-app report button. To report a user or content, send an email with the room name, a description of the issue, and relevant details. Avoid forwarding sensitive material unless it is necessary to explain the concern.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    introduction:
      "Last updated: December 14, 2026. This policy describes information HiveChat may process when you use the app and the choices available to you.",
    sections: [
      {
        title: "Information used by HiveChat",
        paragraphs: [
          "When you create an account or use chat, the service may process account details, authentication data, room membership and room details, messages, files you upload, and technical information needed to operate the service. If you contact support, we also receive the information you choose to include in your message. Do not send passwords, authentication tokens, or unnecessary sensitive personal information to support.",
          "HiveChat uses this information to provide sign-in, room conversations, file sharing, troubleshoot errors, and respond to support requests. Vercel serves the frontend, Render hosts the API, MongoDB stores account, room, and message records, and Cloudinary stores uploaded files. These providers process information as needed to provide their services to HiveChat and are subject to their own applicable terms and privacy policies.",
        ],
      },
      {
        title: "Cookies, local storage, and analytics",
        paragraphs: [
          "The app and its service providers may use cookies, browser storage, or similar technologies to keep the service working, maintain preferences or session state, and understand site usage. You can manage cookies through your browser settings; disabling them or browser storage may affect sign-in or other functionality.",
          "HiveChat uses Vercel Analytics on the site. Analytics technologies may process technical usage information to help understand site performance and visits. Review the applicable provider privacy information for details about its processing.",
        ],
      },
      {
        title: "Google advertising and cookies",
        paragraphs: [
          "Google, as a third-party vendor, uses cookies to serve ads on HiveChat. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to HiveChat and other sites on the internet. You can opt out of personalized advertising at adssettings.google.com or aboutads.info. To learn more about how Google uses data, visit policies.google.com/technologies/partner-sites.",
        ],
      },
      {
        title: "Sharing, retention, and your choices",
        paragraphs: [
          "Information may be shared with service providers that help operate HiveChat, or where disclosure is required to comply with law, protect users, or address misuse of the service. Messages and files are shared with people who can access the room where they are posted; public rooms should not be treated as private.",
          "Data is retained as needed to provide the service and for legitimate operational purposes, subject to applicable law and provider configurations. To ask a privacy question or request help with information associated with your account, contact contact@hivechat.me. We may need enough information to understand and verify a request before responding.",
        ],
      },
      {
        title: "Children and policy updates",
        paragraphs: [
          "HiveChat is not designed to collect personal information from children in violation of applicable law. If you believe a child has provided personal information improperly, contact us so we can review the concern.",
          "We may revise this policy as the app or its providers change. The latest version will be published on this page with an updated date.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    introduction:
      "Last updated: December 14, 2026. By accessing HiveChat, you agree to use the service responsibly and follow these terms.",
    sections: [
      {
        title: "Using HiveChat",
        paragraphs: [
          "You are responsible for activity carried out through your account and for keeping your sign-in credentials private. Provide accurate information when creating an account and notify us if you believe someone else has gained access. You must comply with laws that apply to your use of the service.",
          "Do not use HiveChat to threaten, harass, impersonate, defraud, or unlawfully discriminate against people; distribute malware; interfere with the service; attempt unauthorized access; or post content that violates another person's rights. Do not use the service to facilitate illegal activity.",
        ],
      },
      {
        title: "Rooms and user content",
        paragraphs: [
          "You retain responsibility for messages and files you submit. You must have the rights and permissions needed to share them. By posting content, you allow HiveChat to process and display it as necessary to operate the service and make it available to room participants.",
          "Public rooms are not private spaces. Private rooms require a password to join, but participants may copy, capture, or share what they see. Do not use HiveChat as a secure archive or share information that requires protections the service does not promise.",
        ],
      },
      {
        title: "Availability and enforcement",
        paragraphs: [
          "HiveChat is provided on an evolving basis. Features may change, and uninterrupted or error-free operation is not guaranteed. We may investigate suspected misuse and take reasonable steps to protect the service and its users, including limiting or ending access where appropriate.",
          "To report a concern, contact contact@hivechat.me. HiveChat currently has no in-app reporting tool, so include enough context to identify the issue while avoiding unnecessary sensitive information.",
        ],
      },
      {
        title: "Changes and contact",
        paragraphs: [
          "We may update these terms as the service changes. The current version will be posted on this page with its latest update date. Continued use after an update means you accept the revised terms to the extent permitted by law. If you do not agree, stop using HiveChat.",
          "For questions about these terms, email contact@hivechat.me.",
        ],
      },
    ],
  },
  articles: {
    title: "HiveChat guides",
    introduction:
      "Practical, original guides for setting up useful conversations and keeping online communities welcoming.",
    sections: [
      {
        title: "How to set up a private chat room for your team",
        path: "/articles/private-chat-room-for-your-team",
        images: [
          {
            src: "/Screenshot%202026-12-14%20122346.png",
            alt: "HiveChat's create-room dialog with the private option selected and a room password field",
            caption:
              "Choose Private and set a password when creating a room.",
          },
          {
            src: "/Screenshot%202026-12-14%20122352.png",
            alt: "HiveChat's create-room dialog with the public option selected",
            caption:
              "Public rooms are marked as open for anyone to join.",
          },
          {
            src: "/Screenshot%202026-12-14%20122418.png",
            alt: "HiveChat room list showing joined rooms and an available room",
            caption:
              "The room list separates rooms you have joined from rooms available to join.",
          },
          {
            src: "/Screenshot%202026-12-14%20122435.png",
            alt: "HiveChat private room preview with a password field and Join Room button",
            caption:
              "A private room asks for its password before a visitor can join.",
          },
        ],
        paragraphs: [
          "A useful team room starts with a purpose, not with a long list of channels. Before creating one, write down the outcome the room should support: perhaps a project launch, a shared support rotation, or a weekly planning conversation. A focused purpose helps teammates decide what belongs in the room and where unrelated questions should go. In HiveChat, choose a room name that is recognizable at a glance and create a private room when the conversation is intended only for invited participants.",
          "A detail from building HiveChat: the API refuses to create a private room without a password and hashes that password before saving the room. That is a useful safeguard, but it does not make the conversation confidential after people join. Share the password with intended participants and avoid using the room for secrets.",
          "Treat the room password like an invitation credential. Send it through a channel your team already trusts, share it only with people who need access, and avoid posting it in a public space. If the intended audience changes, check the room membership and reconsider who should still have the password. Password protection helps limit who can join, but it does not make the room a secure vault: participants can copy messages and files, and the service does not promise confidentiality for sensitive or regulated data.",
          "Set a few lightweight expectations in the first conversation. Explain what the room is for, what kind of updates are useful, and how urgent requests should be handled. For example, a project room might be used for decisions, progress notes, and links to working files, while emergencies still use the team's established urgent contact method. This gives people a shared mental model without requiring a complicated moderation system.",
          "Keep discussions understandable to someone who was not online at the same time. Put the key question or decision in the message itself, include enough context for teammates to respond, and attach the relevant document near the message that discusses it. If a conversation produces a lasting decision, summarize that decision explicitly rather than assuming every person will scroll through the entire history.",
          "Finally, review whether the room is still serving its purpose. A room that has become a catch-all may need clearer boundaries or a separate space for a distinct project. An inactive room does not need constant updates, but teams should be clear about whether its old files and messages are still relied upon. Start small, invite the right participants, and refine the room based on how your team actually communicates.",
          "A short welcome message can make the room easier to use from day one. Introduce the purpose, point out who to ask for help, and mention where decisions or time-sensitive updates should be posted. This small orientation helps new members participate without having to reconstruct the team's conventions from older messages.",
        ],
      },
      {
        title: "Tips for moderating a community chat",
        path: "/articles/moderating-a-community-chat",
        images: [
          {
            src: "/Screenshot%202026-12-14%20122454.png",
            alt: "HiveChat public room details showing room information and member count",
            caption:
              "Room details make the room's topic and membership visible to participants.",
          },
          {
            src: "/Screenshot%202026-12-14%20122510.png",
            alt: "HiveChat room participants and room details panel",
            caption:
              "The participants panel provides context about who is currently in a room.",
          },
          {
            src: "/Screenshot%202026-12-14%20122529.png",
            alt: "HiveChat Manage Rooms screen with room summaries and management controls",
            caption:
              "The Manage Rooms screen brings room summaries and management controls together.",
          },
        ],
        paragraphs: [
          "Healthy community moderation begins before a disagreement occurs. Give a room a clear topic and tell members what kinds of participation are welcome. Simple expectations—be respectful, stay relevant, and do not post private information without permission—are easier to remember than a long list of rules. In HiveChat, a descriptive room name can help visitors understand the purpose before joining.",
          "Model the tone you want to see. Welcome newcomers, ask clarifying questions when a message could be read in several ways, and address ideas without attacking the person who shared them. Many conflicts cool down when moderators respond calmly and specifically. If someone raises a concern, acknowledge it and move the discussion toward a concrete next step instead of turning the response into a public argument.",
          "Protect privacy while handling problems. Do not repost a member's personal details as evidence or invite a crowd to confront them. If a situation needs follow-up, gather only the information required to understand it. HiveChat currently does not provide an in-app reporting workflow, so concerns can be sent to contact@hivechat.me with the room name and a concise description. Avoid including passwords or unrelated sensitive content in that message.",
          "That limitation is visible in HiveChat today: there is no report button in the chat interface. We publish an email contact instead, so a report should identify the room and describe the problem without forwarding unrelated private messages. If we add an in-app workflow later, we should explain what information it collects and who can review it.",
          "Make expectations consistent. If a post is off-topic, explain the room's topic and redirect the conversation. If content is harmful or disruptive, describe the specific behavior that needs to stop rather than making assumptions about someone's intent. Consistency helps members understand how decisions are made and reduces the perception that rules are applied differently to different people.",
          "Remember the limits of a chat room. A password-protected room is not guaranteed to be confidential, and moderators cannot prevent every participant from copying or sharing what they see. Do not ask members to share secrets or sensitive personal information as a condition of participation. For serious threats or immediate danger, use appropriate local emergency or professional resources rather than relying on a chat moderator or a support inbox.",
          "A welcoming community is maintained through small habits: set the tone, respond thoughtfully, make concerns easy to raise, and explain decisions. The goal is not to eliminate disagreement; it is to make room for disagreement without allowing it to push people out of the conversation.",
          "When a difficult discussion settles, close the loop with a brief summary of what was decided and where the conversation can continue. That gives affected members a clear ending, helps latecomers understand the outcome, and keeps the room from repeatedly reopening the same unresolved question.",
        ],
      },
      {
        title: "Making file sharing in chat more useful and safer",
        path: "/articles/file-sharing-in-chat",
        paragraphs: [
          "A file is most helpful when people know why it is there. Before uploading, write a short message that names the file's purpose, the version, or the question you want answered. A participant who sees an attachment later should not have to guess whether it is a draft, final copy, or an example. Keep the file near the relevant discussion so room members can connect the document to its context.",
          "Check the file before sending it. Confirm that it is the intended version, that comments or hidden sheets do not reveal information you did not mean to share, and that you have permission to distribute it. Be especially careful with exports and screenshots, which can include names, account details, browser tabs, or other information beyond the main subject. If the file contains confidential or regulated data, use a service designed and approved for that data instead.",
          "Choose the room with the audience in mind. Files in public rooms may be available to a wider group than you expect. A private room uses a password at join time, but anyone admitted can still copy or forward the file. Check who is participating before sharing, and avoid treating room privacy as a guarantee that a file cannot travel further.",
          "HiveChat does not state one fixed maximum upload size in the app. Actual limits can depend on how the service and its storage provider are configured. If an upload fails, try a smaller version and note the approximate size and error message when contacting support. Avoid repeatedly retrying a very large file, particularly on a weak connection, since each attempt can consume time and bandwidth.",
          "In HiveChat's current implementation, an upload is sent to Cloudinary and the resulting file URL and filename are saved in a room message. The chat distinguishes image uploads from other files by content type. That is why a short caption and a clear filename help: the room message is the context people will see alongside the attachment.",
          "Make shared files easier to revisit. Use a descriptive filename, include a date or version when it helps distinguish revisions, and post a message when a new version replaces an old one. If the conversation reaches an important decision based on a file, summarize the decision in the chat. That way, the room remains understandable even when someone does not download every attachment.",
          "Thoughtful file sharing is a combination of context, permission, and audience awareness. A few seconds spent checking those three things can prevent confusion and help protect both the sender and the people in the room.",
          "If collaborators need to make changes, state whether the upload is a reference copy or the version people should edit. Avoid creating a chain of ambiguous filenames such as final, final-new, and final-final. A clear revision note in the conversation makes it easier to coordinate work and reduces the chance that someone acts on an outdated copy.",
        ],
      },
    ],
  },
};

type PublicPageProps = {
  page: PageId;
  articleSectionIndex?: number;
};

const PublicPage = ({ page, articleSectionIndex }: PublicPageProps) => {
  const content = pages[page];
  const articleSection =
    articleSectionIndex === undefined
      ? undefined
      : content.sections[articleSectionIndex];
  const title = articleSection?.title ?? content.title;
  const description =
    articleSection?.paragraphs[0] ?? content.introduction;
  const sections =
    articleSectionIndex !== undefined && articleSection
      ? [articleSection]
      : page === "articles"
        ? content.sections.map((section) => ({
            ...section,
            paragraphs: section.paragraphs.slice(0, 1),
          }))
        : content.sections;

  useEffect(() => {
    document.title = `${title} | HiveChat`;
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute("content", description.slice(0, 155));
  }, [description, title]);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fff" }}>
      <Header />
      <main
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "48px 24px 64px",
          color: "#243447",
          lineHeight: 1.75,
        }}
      >
        <h1 style={{ color: "#45629bff", lineHeight: 1.2 }}>{title}</h1>
        {!articleSection && (
          <p style={{ fontSize: 18, marginBottom: 36 }}>{content.introduction}</p>
        )}
        {sections.map((section) => (
          <section key={section.title} style={{ marginBottom: 32 }}>
            {articleSection ? null : (
              <h2 style={{ color: "#45629bff", fontSize: 23 }}>{section.title}</h2>
            )}
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {articleSection &&
              section.images?.map((image) => (
                <figure key={image.src} className="article-screenshot">
                  <img src={image.src} alt={image.alt} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            {page === "articles" && !articleSection && section.path && (
              <Link to={section.path}>Read the full guide</Link>
            )}
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
};

export default PublicPage;
