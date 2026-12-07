/* EDIT THIS FILE to add your own research.
   Keep quotation marks and commas in place. Text inside [brackets] is a placeholder.
   No claims, references, or medical data have been supplied by the template. */
const PROJECT = {
  title: "Who Does Medicine Study?",
  subtitle: "Gender Bias in Medical Research",
  author: "Rodrigo Guzman",
  course: "WGSS 2105 – Gender & Science",
  professor: "Laura Mauldin",
  university: "University of Connecticut",
  term: "Fall 2026",
  intro: "Women have historically been excluded or underrepresented in certain clinical trials for decades, which raises questions about how well medical research reflects the people it is meant to serve. This website explores why women have been excluded from clinical trials, how their participation has changed over time, and why their representation matters for the effectiveness of medical treatments. Finally, it goes over the influence societal beliefs have on research decisions and medical knowledge. ",
  // For every image: copy a file to assets/images, then set src to its relative path.
  heroImage: {
    src: "assets/images/hero.jpg",
    alt: "Medical professional speaking to a patient",
    caption: "Photo from: Patient Safety and Quality Healthcare (PSQH)",
    label: "Clinical research image"
  },

  problem: {
    title: "Understanding the Problem",
    intro: "Clinical trials are the foundation of medical research and are key to determining whether a treatment is safe and effective. However, who participates or is excluded heavily impacts how well these treatments apply to different groups of people.",
    blocks: [
      { title: "What are clinical trials?", text: "Clinical trials are research studies involving human participants that test new treatments, drugs, or devices to determine if they are safe and effective.", sources: [] },
      { title: "What is gender bias?", text: "Gender bias, specifically in clinical research, occurs when the expectations about gender influence how people are treated. These expectations involve factors such as who is included in the studies, what is investigated, and how findings are interpreted.", sources: [] },
      { title: "Why representation matters", text: "Researchers overlook differences in how treatments affect underrepresented groups in clinical trials, in this case, women. Including a broader range of participants can help identify the differences in effectiveness, side effects, safety, etc.", sources: [] }
    ],
    comparison: [
      { title: "Sex", text: "Sex is based on biological traits such as chromosomes, hormones, and reproductive systems. Due to the physical differences present during clinical trials, men and women process and react to medications differently.", sources: [] },
      { title: "Gender", text: "Unlike biological sex, gender is all about the roles, norms, and expectations shaped by society. These social constructs and cultural beliefs, especially about women's roles and responsibilities, influence who is included in studies.", sources: [] }
    ],
    visual: {
      title: "Does enrollment reflect disease burden?",
      left: { label: "Cancer trial participants", text: "42.9% were female" },
      right: { label: "Cancer disease burden", text: "46.5% was experienced by females, measured in disability-adjusted life years." },
      caption: "A 2021 study of 20,020 U.S. clinical trials from 2000 to 2020 found that women were still left out of cancer research compared to how often they actually get the disease. This clearly shows that certain areas of medicine still lack the right representation.",
      sources: []
    }
  },

  history: {
    title: "A History of Exclusion",
    intro: "For years, women were frequently left out of studies due to concerns about pregnancy and reproductive risks. As time went on, researchers, activists, and policymakers realized this was a big mistake as crucial clinical data was being missed. ",
    image: { src: "assets/images/history.jpg", alt: "", caption: "Dr. Bernadine Healy, the first female director of the NIH, helped increase the inclusion of women in clinical research. Photo credit: NIH History Office", label: "Historical research image" },
    // Replace years and titles with verified historical events. Add or remove objects as needed.
    milestones: [
      { year: "1977", title: "Women Excluded from Early Drug Trials", text: "The FDA prohibited women who could become pregnant from participating in early drug trials. Despite the good intentions, this policy led to a lack of data, limiting what researchers could learn about how medications affect women.", sources: [] },
      { year: "1986", title: "Early Efforts Toward Inclusion", text: "The NIH began to encourage researchers to include women in clinical studies. But still, many studies continued to exclude women as inclusion was not a legal requirement.", sources: [] },
      { year: "1990", title: "Growing Pressure for Change", text: "A government investigation revealed that the inclusion policy set by the NIH was not being followed consistently. This forced the NIH to establish the Office of Research on Women's Health to address the issue so no gaps are found in the research of women's health.", sources: [] },
      { year: "1993", title: "A Major Turning Point", text: "Under the NIH Revitalization Act, women and minorities were legally required to be included in NIH-funded research. Also, the FDA reversed its stance on women being blocked from participating in early drug trials.", sources: [] },
      { year: "2013", title: "The Ambien Dosage Change", text: "Because evidence showed that women usually break down zolpidem more slowly than men, the FDA required lower recommended doses for women on certain sleeping medications that contained zolpidem.", sources: [] },
      { year: "2021", title: "Disparities Still Exist", text: "According to a study of 20,020 U.S. clinical trials, total participation between men and women was balanced, but underrepresentation was still present in certain medical specialties.", sources: [] }
    ]
  },

  caseStudy: {
    title: "Why It Matters: The Ambien Case Study",
    intro: "The case of Ambien is a clear example of why medical research needs to account for differences between men and women. In 2013, new evidence led the FDA to update its dosage guidelines for women taking Ambien.",
    blocks: [
      { title: "The Medication", text: "Ambien, also known as zolpidem, is a prescription medication used to treat insomnia, a sleep disorder that makes it hard to fall asleep or stay asleep.", sources: [] },
      { title: "The Research Findings", text: "Studies found that women tend to clear zolpidem out of their systems more slowly than men. Because of this, the medication can stay active in their system the morning after taking it, which affects their alertness and ability to drive.", sources: [] },
      { title: "The FDA Response", text: "In 2013, the FDA ordered manufacturers to lower the standard starting dose of immediate-release Ambien for women by half, from 10 mg to 5 mg. The FDA also recommended considering a lower dose for men.", sources: [] }
    ],
    image: { src: "assets/images/ambien.png", alt: "", caption: "Graphic warning about the effects of sleeping medications on driving. Photo credit: AARP", label: "Case study image" },
    chart: {
      title: "Before and after",
      // ILLUSTRATION ONLY: these arbitrary numbers are not doses or research findings.
      // Replace values with verified comparable figures, add the real unit, then change demo to false.
      demo: false,
      unit: "mg",
      bars: [
        { label: "Previous recommendation", value: 10 },
        { label: "Revised recommendation (2013)", value: 5 }
      ],
      caption: "In 2013, the recommended starting dose of immediate-release Ambien for women was reduced by 50% to improve patient safety.",
      sources: []
    },
    takeaway: "The Ambien case study shows why including diverse populations in clinical trials and examining sex-related differences are crucial to help researchers identify safety concerns and develop appropriate treatments.",
    sources: []
  },

  intersectionality: {
    title: "Beyond Gender: Intersectionality",
    intro: "Intersectionality helps us understand how overlapping social identities, such as race, age, and socioeconomic status, affect people's experiences. In this context, gender is not the only thing that influences who participates in clinical trials. The factors mentioned previously can create barriers that make it more difficult for certain groups of women to participate.",
    factors: [
      { icon: "◉", title: "Race and ethnicity", text: "Some of the barriers that women of color face in clinical trials include racial discrimination, language barriers, cultural differences, and mistrust due to the historical mistreatment they have received in the medical system. Therefore, although increasing women's representation is essential, it does not guarantee racial and ethnic diversity. ", sources: [] },
      { icon: "◷", title: "Age", text: "Older women also face barriers to participation due to health conditions, mobility issues, and various eligibility criteria. Their exclusion follows the same pattern we've seen with other groups, leaving researchers with limited knowledge about how treatments can affect the underrepresented group. ", sources: [] },
      { icon: "▤", title: "Socioeconomic status", text: "Women with lower incomes struggle to participate in clinical trials due to financial constraints, lack of transportation, childcare expenses, and limited flexibility in their schedules. These barriers prevent them from participating in clinical trials despite their willingness to do so.", sources: [] },
      { icon: "✚", title: "Access to healthcare", text: "Longer travel times and distance to clinical trial sites also create barriers as they make it more difficult for women to participate consistently, especially when limited healthcare access already leaves them with fewer chances to hear about clinical trials. ", sources: [] }
    ],
    conclusion: "One may think that, because these challenges overlap, simply increasing the overall number of women in clinical trials won't solve the problem. For example, a woman dealing with both a lower income and a long distance to a research facility faces compounding financial and geographic barriers at once. This is why intersectionality matters here: increasing the number of women in clinical trials only works if researchers look at the specific, combined circumstances shaping the lives of women. ",
    sources: []
  },

  society: {
    title: "Science and Society: Course Connections",
    intro: "The history of women's participation in clinical trials proves that science and society are closely tied together. Cultural beliefs often decide who researchers choose to study and what conclusions get made. In turn, what researchers discover can also influence society's beliefs and expectations, reshaping how healthcare works for everyone.",
    coproduction: {
      title: "Coproduction",
      text: "Coproduction is the idea that science and society constantly influence each other. We clearly see this in the history of women's participation in clinical trials: fears around pregnancy and reproductive safety led to policies that kept certain women out of studies, which in turn limited the knowledge that could be gained and left big gaps in knowing how treatments affect women. As time went on, people recognized these gaps were a big problem, and public pressure alongside new scientific findings pushed the medical field to update its policies and practices. ",
      sources: []
    },
    diagram: {
      nodes: [
        { label: "Societal Beliefs", text: "Concerns about pregnancy and reproductive safety." },
        { label: "Research Decisions", text: "Women of childbearing potential excluded from certain drug trials." },
        { label: "Medical Knowledge", text: "Limited understanding of how medical treatments affect women." }
      ],
      feedback: "Scientific evidence challenges existing beliefs and contributes to changes in research policies.",
      caption: "As mentioned in the coproduction section, social concerns played a big role in deciding who participated in clinical trials, leading to incomplete medical findings. Therefore, calling attention to these gaps and changing research policies show how much science and society influence each other.",
      sources: []
    },
    concepts: [
      { title: "Sex vs. Gender", text: "The Ambien example highlights how biological sex differences change the way people react to medications. At the same time, the long history of women's exclusion from studies shows how social norms about gender determine who gets studied.", sources: [] },
      { title: "Gender Bias", text: "Gender bias isn't just about individual attitudes; it can be built into research rules and everyday practices. The 1977 FDA policy shows how decisions intended to protect women could actually end up hurting them by limiting the medical knowledge available about their health.", sources: [] },
      { title: "Intersectionality", text: "Simply getting more women into clinical trials doesn't automatically address the inequalities in medical research. Factors such as race, age, income, and healthcare access overlap and end up deciding which women actually have the opportunity to join a study.", sources: [] }
    ]
  },

  knowledge: {
    title: "Test Your Knowledge",
    intro: "Explore the flashcards and quiz below to test your knowledge about gender bias in clinical research. Think about how decisions in scientific research can affect medical knowledge, patient safety, and society.",
    flashcards: [
      { question: "Why can excluding certain populations from clinical trials affect the quality of medical knowledge?", answer: "When certain groups are left out, researchers can overlook  those groups, creating blind spots in safety, side effects, and whether the medication actually works." },
      { question: "How could a policy intended to protect women actually harm them?", answer: "We can use the 1977 FDA policy as an example. Even though the rule was meant to protect pregnant women from being harmed, it ended up leaving doctors with way less data on how medications affect women's bodies." },
      { question: "How can both sex and gender influence clinical research?", answer: "Biological sex differences can change how someone's body reacts to medication, while social expectations and assumptions about gender can shape who gets included in the studies." },
      { question: "Why is increasing the overall number of women in clinical trials not enough?", answer: "Increasing the overall number of women in clinical trials is not enough as women don't all share the same life circumstances. Factors like race, age, income, and healthcare access still play a significant role in keeping groups out of clinical trials." }
    ],
    // correctIndex starts at 0: 0 = first choice, 1 = second choice, etc.
    // The sample answer patterns are only here to test the quiz interaction.
    quiz: [
      { question: "Suppose someone claims that gender bias in clinical trials disappeared after the 1993 NIH Revitalization Act. What is the best response?", choices: ["The law encouraged inclusion, but it did not establish legal requirements.", "The law focused on drug safety rather than research participation.", "The law improved inclusion, but barriers and underrepresentation could still exist.", "The law solved gender bias by forcing every single trial to enroll equal numbers of men and women."], correctIndex: 2, explanation: "Although legal requirements of inclusion were a big step forward, they did not eliminate every barrier or guarantee representation." },
      { question: "Looking at the FDA's 2013 decision to cut the starting dose of immediate-release Ambien in half for women, what is the best takeaway?", choices: ["Studying sex-related differences can help improve medication safety.", "Social expectations were the main reason women processed Ambien differently.", "Women generally need lower doses of prescription medications.", "The original Ambien trials must have excluded all women."], correctIndex: 0, explanation: "Examining those differences in zolpidem elimination helped the FDA identify safety concerns and make a more informed decision about dosing." },
      { question: "Imagine a clinical trial enrolls the same number of men and women, but almost all of the women are wealthy and live close to major hospitals. What would an intersectional perspective suggest in this situation?", choices: ["Equal gender participation makes socioeconomic differences less relevant.", "Researchers should focus on increasing the overall number of women in the study.", "Recruitment should focus on gender before considering other barriers.", "Equal gender participation can still hide other inequalities in representation."], correctIndex: 3, explanation: "Factors such as income and geographic location can affect which women participate, even when there is an equal gender split." },
      { question: "Which situation best demonstrates coproduction between science and society?", choices: ["Social concerns shape research policies, and later research findings end up reshaping those same rules.", "Public concerns influence research funding and how participants are recruited.", "Doctors update their practices after reviewing new scientific findings.", "Researchers discover a biological difference between sexes while testing a new drug."], correctIndex: 0, explanation: "This answer illustrates the two-way relationship in which society shapes scientific research and scientific knowledge helps reshape society." }
    ]
  },

  conclusion: {
    title: "Conclusion & Reflection",
    findings: "After looking at all the sources and findings across this project, we are able to see that gender assumptions and social concerns play a big role in determining who gets included in clinical research. This is clearly reflected in decisions that were intended to protect women, as they left big gaps in medical knowledge about women's health. Underrepresentation may still be present, but the 1993 Revitalization Act was crucial in order to address these types of issues. It still set the right path for a change in the field's policies.\n\nThe Ambien case served as a good opportunity to change the usual conclusions we draw whenever someone mentions underrepresentation. When we look at this case, we are able to realize that it's not a matter of equality or evenly splitting the overall number of men and women in a study; rather, it is about advocating for safety and being analytical by not relying on one-size-fits-all assumptions. Engaging with intersectional perspectives helps researchers take into account the different struggles women face as they try to join a study.\n\nAfter connecting all the dots on this project, we land at the concept of coproduction. Coproduction helps us understand that society shapes how research gets done, and in turn, scientific discoveries shape old beliefs that end up changing medical care. Ultimately, we see that the inclusion of diverse groups and paying more attention to treatments affecting people differently actually help with the knowledge gathered from studies and the medications developed based on that knowledge.",
    reflection: "I picked this for my project because healthcare affects everyone, and we often don't think about how much the people behind the studies affect the medical facts. I believed that specifically focusing on clinical research would help me understand the core problem of gender bias across medicine.\n\nCertainly, it was eye-opening to see that policies meant to protect women ended up hurting them, and as I dived deeper into these facts, the way I look at science started to change. I began to realize how much social beliefs, policies, and decisions influence the knowledge gathered from studies, shifting away from the objective purpose of science.\n\nI believed that focusing on these 5 main sources would help me stay grounded in the purpose of my project. I initially centered my project around four questions: why women were excluded, how their exclusion affected knowledge and treatments, what changes were made, and, based on everything I researched, what conclusion I could draw about the relationship between science, gender, and society. These questions helped me stay on track because they target different parts of my sources. As I constantly thought about these questions through my work, the progress made and the challenges that still exist became more visible.\n\nI believe that I achieved the goal I set for this project, and I feel satisfied with how it turned out. I was able to connect all my research to the concepts we learned in class and add an interactive and more engaging aspect to the website. I hope this website encourages others to think more about where medical knowledge comes from and whom it represents.",
    sources: []
  },

  references: {
    title: "References",
    intro: "This website is based on government publications, scientific studies, and research on women's participation in clinical trials. The first five sources listed, which I centered my project around, helped me understand the history of gender bias in clinical research, the changes made to address these issues, and why representation remains important. The last four sources listed are additional references that helped me better understand clinical trials, sex and gender, and intersectionality.",
    // Add verified sources here. Each id must be unique, with no spaces.
    // Example FORMAT ONLY (placeholder, not an actual reference):
    // { id: "my-source", title: "Verified source title", author: "Author or organization", year: "2026", url: "https://...", description: "Optional note" },
    // To cite that source in another section, change that section's sources: [] to sources: ["my-source"]
    items: [
      {
        id: "nih-history",
        title: "History of Women's Participation in Clinical Research",
        author: "National Institutes of Health, Office of Research on Women's Health",
        year: "2024",
        url: "https://orwh.od.nih.gov/toolkit/recruitment/history",
        description: "Provides historical context on the exclusion of women from clinical trials and the development of policies promoting inclusion."
      },
      {
        id: "nih-inclusion",
        title: "NIH Policy and Guidelines on the Inclusion of Women and Minorities as Subjects in Clinical Research",
        author: "National Institutes of Health",
        year: "2001",
        url: "https://grants.nih.gov/policy-and-compliance/policy-topics/inclusion/women-and-minorities/guideline",
        description: "Explains the inclusion requirements established following the NIH Revitalization Act of 1993. Used for historical policy context."
      },
      {
        id: "fda-zolpidem",
        title: "Questions and Answers: Risk of Next-Morning Impairment After Use of Insomnia Drugs; FDA Requires Lower Recommended Doses for Certain Drugs Containing Zolpidem",
        author: "U.S. Food and Drug Administration",
        year: "2013",
        url: "https://www.fda.gov/drugs/drug-safety-and-availability/questions-and-answers-risk-next-morning-impairment-after-use-insomnia-drugs-fda-requires-lower",
        description: "Provides evidence behind the changes to zolpidem dosage recommendations and demonstrates the importance of studying sex-related differences."
      },
      {
        id: "jama-trials",
        title: "Analysis of Female Enrollment and Participant Sex by Burden of Disease in US Clinical Trials Between 2000 and 2020",
        author: "Steinberg, J. R., Turner, B. E., Weeks, B. T., Magnani, C. J., Wong, B. O., Rodriguez, F., Yee, L. M., & Cullen, M. R. — JAMA Network Open",
        year: "2021",
        url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2781192",
        description: "Analyzes 20,020 clinical trials and provides statistical evidence of differences in representation across medical specialties."
      },
      {
        id: "women-inclusion",
        title: "Advancing the Inclusion of Underrepresented Women in Clinical Research",
        author: "Bierer, B. E., Meloney, L. G., Ahmed, H. R., & White, S. A. — Cell Reports Medicine",
        year: "2022",
        url: "https://pubmed.ncbi.nlm.nih.gov/35492242/",
        description: "Examines barriers affecting underrepresented women and proposes practical ways to improve participation in clinical research."
      },
      {
        id: "nih-trials",
        title: "The Basics",
        author: "National Institutes of Health, Clinical Center",
        year: "n.d.",
        url: "https://clinical.nih.gov/participate-clinical-research/the-basics",
        description: "Explains what clinical trials are, how they are conducted, and their importance in evaluating medical treatments."
      },
      {
        id: "who-gender",
        title: "Gender and Health",
        author: "World Health Organization",
        year: "2021",
        url: "https://www.who.int/news-room/questions-and-answers/item/gender-and-health",
        description: "Explains the differences between sex and gender and how both can influence health and healthcare."
      },
      {
        id: "fda-history",
        title: "Study and Evaluation of Sex Differences in the Clinical Evaluation of Drugs",
        author: "U.S. Food and Drug Administration",
        year: "1993",
        url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/study-and-evaluation-sex-differences-clinical-evaluation-drugs",
        description: "Provides historical guidance on including women and evaluating sex-related differences in drug research."
      },
      {
        id: "trial-inequalities",
        title: "The Role of Social, Economic, and Medical Marginalization in Cancer Clinical Trial Participation Inequities: A Systematic Review",
        author: "Hanvey, G. A., Johnson, H., Cartagena, G., Dede, D. E., Krieger, J. L., Ross, K. M., & Pereira, D. B. — Journal of Clinical and Translational Science",
        year: "2025",
        url: "https://pubmed.ncbi.nlm.nih.gov/40052046/",
        description: "Examines how overlapping social, economic, and medical barriers influence representation in cancer clinical trials."
      }
    ]
  }
};
