import {AnswerPresenter, HintsPresenter, QuestionContext, QuestionFooterPresenter, QuestionMetaPresenter} from "./presenters/questions/QuestionMetaPresenter";
import {CHOICE_TYPES} from "./ChoiceInserter";
import {TabsPresenter} from "./presenters/TabsPresenter";
import React, {FunctionComponent, Provider} from "react";
import {ChoicePresenter, CoordinateItemPresenter} from "./presenters/ChoicePresenter";
import {Content, Figure} from "../../isaac-data-types";
import {FigurePresenter} from "./presenters/FigurePresenter";
import {ValuePresenter} from "./presenters/BaseValuePresenter";
import {ContentValueOrChildrenPresenter} from "./presenters/ContentValueOrChildrenPresenter";
import {AccordionPresenter} from "./presenters/AccordionPresenter";
import {CodeSnippetPresenter} from "./presenters/CodeSnippetPresenter";
import {VideoPresenter} from "./presenters/VideoPresenter";
import {GlossaryTermPresenter} from "./presenters/GlossaryTermPresenter";
import {EmailTemplatePresenter} from "./presenters/EmailTemplatePresenter";
import {AnvilAppPresenter} from "./presenters/AnvilAppPresenter";
import {BookDetailPagePresenter, BookIndexPagePresenter, EventPagePresenter, GenericPagePresenter, PagePresenter, QuizPagePresenter, QuizSectionPresenter, RevisionPagePresenter} from "./presenters/pagePresenters";
import {PodPresenter} from "./presenters/PodPresenter";
import {defaultMeta, MetaItemKey} from "./Metadata";
import {CardDeckPresenter, CardPresenter} from "./presenters/CardPresenter";
import {MetaItems} from "./metaItems";
import {
    ClozeDndQuestionPresenter,
    DndChoicePresenter,
    ItemChoicePresenter,
    ItemPresenter,
    ItemQuestionPresenter,
    ReorderParsonsQuestionPresenter
} from "./presenters/questions/ItemQuestionPresenter";
import styles from "./styles/semantic.module.css";
import {ListChildrenPresenter} from "./presenters/ListChildrenPresenter";
import {CalloutPresenter} from "./presenters/CalloutPresenter";
import {ImageCalloutPresenter} from "./presenters/ImageCalloutPresenter";
import { SidebarEntryPresenter, SidebarPresenter } from "./presenters/SidebarPresenters";
import { DesmosEmbeddingPresenter } from "./presenters/DesmosEmbeddingPresenter";
import { GeogebraEmbeddingPresenter } from "./presenters/GeogebraEmbeddingPresenter";
import { QUESTION_TYPES } from "../../services/constants";
import { LLMQuestionPresenter } from "./presenters/questions/LLMQuestionPresenter";
import { InteractiveCodeSnippetPresenter } from "./presenters/InteractiveCodeSnippetPresenter";
import { InlineQuestionPartPresenter, InlineRegionPresenter } from "./presenters/questions/InlineQuestionPresenter";
import { MultipleChoiceQuestionPresenter } from "./presenters/questions/MultipleChoiceQuestionPresenter";
import { NumericQuestionPresenter } from "./presenters/questions/NumericQuestionPresenter";
import { GraphSketcherQuestionPresenter } from "./presenters/questions/GraphSketcherQuestionPresenter";
import { CoordinateQuestionFooterPresenter, CoordinateQuestionPresenter } from "./presenters/questions/CoordinateQuestionPresenter";
import { SymbolicChemistryQuestionPresenter, SymbolicQuestionPresenter } from "./presenters/questions/SymbolicQuestionPresenter";
import { StringMatchQuestionPresenter } from "./presenters/questions/StringMatchQuestionPresenter";
import { QuickQuestionPresenter } from "./presenters/questions/QuickQuestionPresenter";
import { siteSpecific } from "../../services/site";

export type ContentType =
    | "content"
    | "content$accordion"
    | "content$horizontal"
    | "content$clearfix"
    | "content$callout"
    | "content$tabs"
    | "isaacConceptPage"
    | "isaacQuestionPage"
    | "isaacFastTrackQuestionPage"
    | "isaacEventPage"
    | "isaacBookIndexPage"
    | "isaacBookDetailPage"
    | "isaacRevisionDetailPage"
    | "isaacTopicSummaryPage"
    | "isaacPageFragment"
    | "page"
    | "sidebar"
    | "sidebarEntry"
    | "sidebarGroup"
    | "isaacQuiz"
    | "hints"
    | "figure"
    | "codeSnippet"
    | "interactiveCodeSnippet"
    | "codeTabs"
    | "image"
    | "video"
    | "desmosEmbedding"
    | "geogebraEmbedding"
    | "glossaryTerm"
    | "emailTemplate"
    | "anvilApp"
    | "isaacQuizSection"
    | "isaacPod"
    | "isaacCard"
    | "isaacCardDeck"
    | "isaacImageCallout"
    | "isaacWildcard"
    | "item"
    | "parsonsItem"
    | "item$choice"
    | "dndItem$choice"
    | "inlineQuestionPart"
    | "isaacInlineRegion"
    | "coordinateItem$choice"
    | QUESTION_TYPES
    | CHOICE_TYPES
;

export interface PresenterProps<D = Content> {
    doc: D;
    update: <T extends D>(newContent: T, invertible?: boolean) => void;
}

export type Presenter<D extends Content = Content> = FunctionComponent<PresenterProps<D>>;

interface RegistryEntry {
    name?: string;
    headerPresenter?: Presenter;
    bodyPresenter?: ValuePresenter;
    footerPresenter?: Presenter;
    blankValue?: string;
    metadata?: (MetaItemKey | ((doc: Content) => MetaItemKey | undefined))[];
    contextProviderWrapper?: Provider<Content | null>;
    className?: string;
}

const content: RegistryEntry = {
    headerPresenter: undefined,
    bodyPresenter: ContentValueOrChildrenPresenter,
    footerPresenter: undefined,
};
const callout: RegistryEntry = {
    name: "Callout",
    bodyPresenter: CalloutPresenter,
};
const choice: RegistryEntry = {
    name: "Choice",
    bodyPresenter: ChoicePresenter,
};
const accordion: RegistryEntry = {
    name: "Accordion",
    bodyPresenter: AccordionPresenter,
};
const horizontal: RegistryEntry = {
    name: "Side-by-side layout",
    className: styles.horizontal,
    bodyPresenter: ListChildrenPresenter,
};
const clearfix: RegistryEntry = {
    name: "Clearfix",
    bodyPresenter: () => <div className={"text-center pb-3"}>
        <hr/>
        <i>This block is used to clear floating elements</i>
    </div>,
};
const tabs: RegistryEntry = {
    name: "Tabs",
    bodyPresenter: TabsPresenter,
};
const hints: RegistryEntry = {
    name: "Hints",
    bodyPresenter: (props) => <TabsPresenter {...props} />,
};
const question: RegistryEntry = {
    name: "Question",
    headerPresenter: QuestionMetaPresenter,
    bodyPresenter: ContentValueOrChildrenPresenter,
    footerPresenter: QuestionFooterPresenter,
    blankValue: "Enter question body here",
    contextProviderWrapper: QuestionContext.Provider
};
const isaacSymbolicQuestion = {
    ...question,
    headerPresenter: SymbolicQuestionPresenter,
};
const isaacSymbolicChemistryQuestion = {
    ...question,
    headerPresenter: SymbolicChemistryQuestionPresenter,
};
const isaacStringMatchQuestion = {
    ...question,
    headerPresenter: StringMatchQuestionPresenter,
};
const isaacItemQuestion = {
    ...question,
    bodyPresenter: ItemQuestionPresenter,
    footerPresenter: undefined,
};
const isaacClozeDragAndDropQuestion = {
    ...question,
    bodyPresenter: ClozeDndQuestionPresenter,
    footerPresenter: undefined,
};
const isaacReorderParsonsQuestion = {
    ...question,
    bodyPresenter: ReorderParsonsQuestionPresenter,
    footerPresenter: undefined,
};
const isaacLLMFreeTextQuestion: RegistryEntry = {
    ...question,
    bodyPresenter: ContentValueOrChildrenPresenter,
    footerPresenter: LLMQuestionPresenter,
};
// "I have completed this section": students only see a checkbox with a fixed label, so there is no body, choices, answer or hints
const isaacCompletionQuestion: RegistryEntry = {
    ...question,
    bodyPresenter: undefined,
    footerPresenter: undefined,
};
const item = {
    bodyPresenter: ItemPresenter,
};

const mediaMeta: MetaItemKey[] = [...defaultMeta, "altText", "attribution"];
const figure: RegistryEntry = {
    name: "Figure",
    bodyPresenter: FigurePresenter,
    blankValue: "Enter caption here",
    metadata: (mediaMeta as RegistryEntry['metadata'])?.toSpliced(
        // hide altText if doc.altText is the empty string (i.e. has been marked as decorative)
        mediaMeta.indexOf("altText"), 
        1, 
        (doc: Figure) => (doc.decorative ? undefined : "altText")
    ),
};
const video: RegistryEntry = {
    name: "Video",
    bodyPresenter: VideoPresenter,
    metadata: mediaMeta,
};
const desmosEmbedding: RegistryEntry = {
    name: "Desmos Embedding",
    bodyPresenter: DesmosEmbeddingPresenter,
    metadata: mediaMeta,
};
const geogebraEmbedding: RegistryEntry = {
    name: "Geogebra Embedding",
    bodyPresenter: GeogebraEmbeddingPresenter,
    metadata: mediaMeta,
};
const codeSnippet: RegistryEntry = {
    name: "Code Snippet",
    bodyPresenter: CodeSnippetPresenter,
};
const interactiveCodeSnippet: RegistryEntry = {
    name: "Interactive Code Snippet",
    bodyPresenter: InteractiveCodeSnippetPresenter,
};
const codeTabs: RegistryEntry = {
    name: "Code Tabs",
    bodyPresenter: TabsPresenter,
};
const glossaryTerm: RegistryEntry = {
    name: "Glossary term",
    bodyPresenter: GlossaryTermPresenter,
};
const anvilApp: RegistryEntry = {
    name: "Anvil app",
    bodyPresenter: AnvilAppPresenter,
    metadata: [...defaultMeta, "appId", "appAccessKey"],
};
const isaacPod: RegistryEntry = {
    name: "Pod",
    bodyPresenter: PodPresenter,
    metadata: [...defaultMeta, "published"]
};
const emailTemplate: RegistryEntry = {
    ...content,
    name: "Email template",
    bodyPresenter: EmailTemplatePresenter,
    metadata: [...defaultMeta, "published"]
};
const isaacCard: RegistryEntry = {
    name: "Card",
    bodyPresenter: CardPresenter,
};
const isaacCardDeck: RegistryEntry = {
    name: "Card Deck",
    bodyPresenter: CardDeckPresenter,
};
const isaacImageCallout: RegistryEntry = {
    name: "Image Callout",
    bodyPresenter: ImageCalloutPresenter,
};
const isaacInlineRegion: RegistryEntry = {
    name: "Inline Region",
    bodyPresenter: InlineRegionPresenter,
    footerPresenter: HintsPresenter,
};
const isaacInlineQuestionPart: RegistryEntry = {
    name: "Inline Question Part",
    bodyPresenter: InlineQuestionPartPresenter,
};

const pageMeta: MetaItemKey[] = ["audience", ...defaultMeta, "relatedContent", "permissions", "notes", "teacherNotes"];
const pageMetaTail: MetaItemKey[] = siteSpecific(["published", "deprecated"], ["expandedLayout", "published", "deprecated"]);
const basePage: RegistryEntry = {
    ...content,
    name: "Page",
    headerPresenter: PagePresenter,
    metadata: pageMeta,
};
const contentPage: RegistryEntry = {
    ...basePage,
    bodyPresenter: GenericPagePresenter,
    metadata: [...pageMeta, ...pageMetaTail, "summary"],
};
const isaacTopicSummaryPage: RegistryEntry = {
    ...contentPage,
    metadata: [...contentPage.metadata ?? [], "linkedGameboards"],
};
const isaacQuestionPage: RegistryEntry = {
    ...basePage,
    metadata: [...pageMeta, "attribution", "supersededBy", ...pageMetaTail],
};
const isaacFastTrackQuestionPage: RegistryEntry = {
    ...isaacQuestionPage,
    metadata: [...isaacQuestionPage.metadata ?? [], "level"]
};
const isaacConceptPage: RegistryEntry = {
    ...isaacQuestionPage,
    metadata: [...isaacQuestionPage.metadata ?? [], "summary"]
};
const isaacEventPage: RegistryEntry = {
    ...basePage,
    name: "Event Page",
    headerPresenter: EventPagePresenter,
    metadata: [...pageMeta, ...pageMetaTail, "emailEventDetails", "emailConfirmedBookingText", "emailWaitingListBookingText", "date", "end_date", "bookingDeadline", "prepWorkDeadline", "numberOfPlaces", "eventStatus", "location", "isaacGroupToken", "reservations", "preResources", "postResources"],
};
const isaacBookIndexPage: RegistryEntry = {
    ...basePage,
    name: "Book Index Page",
    bodyPresenter: BookIndexPagePresenter,
    metadata: [...pageMeta, ...pageMetaTail],
};
const isaacBookDetailPage: RegistryEntry = {
    ...basePage,
    name: "Book Detail Page",
    bodyPresenter: BookDetailPagePresenter,
    metadata: [...pageMeta, ...pageMetaTail],
};
const isaacRevisionPage: RegistryEntry = {
    ...basePage,
    name: "Revision Page",
    bodyPresenter: RevisionPagePresenter,
    metadata: [...pageMeta, ...pageMetaTail],
};

const isaacQuiz: RegistryEntry = {
    name: "Test",
    bodyPresenter: QuizPagePresenter,
    metadata: ["audience", ...defaultMeta, "hiddenFromStudentsAndTutors", "hiddenFromTeachers", "published", "deprecated", "attribution"],
};
const isaacQuizSection: RegistryEntry = {
    ...content,
    headerPresenter: QuizSectionPresenter,
};

const isaacWildcard: RegistryEntry = {
    name: "Wildcard",
    headerPresenter: PagePresenter,
    metadata: [...defaultMeta, "description", "url", "published"],
};

const sidebar: RegistryEntry = {
    name: "Sidebar",
    bodyPresenter: SidebarPresenter,
    metadata: [...defaultMeta, "published"],
};

const sidebarEntry: RegistryEntry = {
    name: "Sidebar Entry",
    bodyPresenter: SidebarEntryPresenter,
};

const sidebarGroup: RegistryEntry = {
    name: "Sidebar Group",
    bodyPresenter: SidebarEntryPresenter,
};

export const REGISTRY: Record<ContentType, RegistryEntry> = {
    content,
    page: contentPage,
    isaacTopicSummaryPage: isaacTopicSummaryPage,
    isaacPageFragment: contentPage,
    isaacConceptPage,
    isaacQuestionPage,
    isaacFastTrackQuestionPage,
    isaacEventPage,
    isaacBookIndexPage,
    isaacBookDetailPage,
    isaacRevisionDetailPage: isaacRevisionPage,
    isaacQuiz,
    isaacWildcard,
    sidebar,
    sidebarEntry,
    sidebarGroup,
    content$accordion: accordion,
    content$horizontal: horizontal,
    content$clearfix: clearfix,
    content$callout: callout,
    content$tabs: tabs,
    hints,
    // Quick questions don't have choices or hints
    isaacQuestion: {
        ...question,
        headerPresenter: QuickQuestionPresenter,
        footerPresenter: AnswerPresenter
    },
    isaacMultiChoiceQuestion: {...question, headerPresenter: MultipleChoiceQuestionPresenter},
    choice: choice,
    isaacNumericQuestion: {...question, headerPresenter: NumericQuestionPresenter},
    quantity: choice,
    isaacSymbolicQuestion,
    formula: choice,
    isaacSymbolicChemistryQuestion,
    chemicalFormula: choice,
    isaacSymbolicLogicQuestion: isaacSymbolicQuestion,
    logicFormula: choice,
    isaacStringMatchQuestion,
    stringChoice: choice,
    isaacFreeTextQuestion: isaacStringMatchQuestion,
    freeTextRule: choice,
    isaacLLMFreeTextQuestion,
    isaacCompletionQuestion,
    isaacRegexMatchQuestion: isaacStringMatchQuestion,
    inlineQuestionPart: isaacInlineQuestionPart,
    isaacInlineRegion: isaacInlineRegion,
    regexPattern: choice,
    isaacGraphSketcherQuestion: {...question, headerPresenter: GraphSketcherQuestionPresenter},
    graphChoice: choice,
    isaacItemQuestion,
    isaacReorderQuestion: isaacReorderParsonsQuestion,
    isaacParsonsQuestion: isaacReorderParsonsQuestion,
    itemChoice: choice,
    parsonsChoice: choice,
    isaacClozeQuestion: isaacClozeDragAndDropQuestion,
    isaacDndQuestion: isaacClozeDragAndDropQuestion,
    dndChoice: choice,
    dndItem$choice: {bodyPresenter: DndChoicePresenter},
    coordinateItem$choice: {bodyPresenter: CoordinateItemPresenter},
    coordinateChoice: choice,
    isaacCoordinateQuestion: {...question, headerPresenter: CoordinateQuestionPresenter, footerPresenter: CoordinateQuestionFooterPresenter},
    item,
    parsonsItem: item,
    item$choice: {bodyPresenter: ItemChoicePresenter},
    figure,
    image: {...figure, name: "Image"},
    codeSnippet,
    interactiveCodeSnippet,
    codeTabs,
    video,
    desmosEmbedding,
    geogebraEmbedding,
    glossaryTerm,
    emailTemplate,
    anvilApp,
    isaacQuizSection,
    isaacPod,
    isaacCard,
    isaacCardDeck,
    isaacImageCallout,
};

const unknown: RegistryEntry = {
    ...content,
    name: "Unknown",
    metadata: Object.keys(MetaItems) as MetaItemKey[],
};

export function getEntryType(doc: ContentType | Content) {
    if (typeof doc === "string") {
        return REGISTRY[doc];
    }
    const typeWithLayout = `${doc.type}$${doc.layout?.includes("/") ? doc.layout?.slice(0, doc.layout.indexOf("/")) : doc.layout}` as ContentType;
    return REGISTRY[typeWithLayout] || REGISTRY[doc.type as ContentType] || unknown;
}
