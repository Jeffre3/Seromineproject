$(document).ready(function() {
    var facts = [
        "Prevalence: ADHD is one of the most common neurodevelopmental disorders of childhood, affecting approximately 5% of children globally.",
        "Symptoms: Symptoms of ADHD include inattention, hyperactivity, and impulsivity. These symptoms can vary in severity and presentation.",
        "Diagnosis: ADHD is typically diagnosed in childhood, but it can persist into adolescence and adulthood. Diagnosis involves a comprehensive evaluation of symptoms and their impact on daily functioning.",
        "Types: There are three main subtypes of ADHD: predominantly inattentive presentation, predominantly hyperactive-impulsive presentation, and combined presentation, which includes symptoms of both inattention and hyperactivity-impulsivity.",
        "Causes: The exact cause of ADHD is not known, but factors such as genetics, brain structure and function, prenatal exposure to substances (e.g., alcohol, tobacco), and environmental factors may contribute to its development.",
        "Treatment: Treatment for ADHD often includes a combination of behavioral therapy and medication. Behavioral therapy focuses on developing coping strategies and improving organizational skills, while medication (such as stimulants or non-stimulants) can help manage symptoms.",
        "Coexisting Conditions: ADHD often coexists with other conditions, such as learning disabilities, anxiety disorders, depression, and behavioral disorders. These comorbidities can complicate diagnosis and treatment.",
        "Lifelong Impact: ADHD can have a significant impact on various aspects of life, including academic performance, social relationships, and employment. However, with appropriate management and support, individuals with ADHD can lead fulfilling lives.",
        "Gender Differences: Boys are more commonly diagnosed with ADHD than girls, but this may be due to differences in symptom presentation and diagnostic criteria. Girls with ADHD may be more likely to exhibit inattentive symptoms, which can be overlooked or misinterpreted.",
        "Awareness and Advocacy: Increased awareness and understanding of ADHD are essential for reducing stigma, promoting early intervention, and advocating for appropriate support and accommodations in educational and workplace settings."
    ];

    var totalFacts = facts.length;
    var currentPage = 1;

    
    $('#currentPage').text(currentPage);
    $('#totalPages').text(totalFacts);

    
    function updateFact(page) {
        $('#fact').val(facts[page - 1]);
        $('#currentPage').text(currentPage);
    }

    
    $('#nextBtn').click(function() {
        currentPage++;
        if (currentPage > totalFacts) {
            currentPage = 1;
        }
        updateFact(currentPage);
    });

    
    $('#prevBtn').click(function() {
        currentPage--;
        if (currentPage < 1) {
            currentPage = totalFacts;
        }
        updateFact(currentPage);
    });
});
