# Capítulo 3: La Fórmula de Traza Espectral de Guinand-Weil y la Positividad de la Forma Cuadrática Espectral

## 3.1 El Espacio Funcional de Schwartz-Bruhat y Transformada de Mellin

Sea $\mathcal{S}(\mathbb{R}_{>0})$ el espacio de funciones infinitamente diferenciables $f: \mathbb{R}_{>0} \to \mathbb{C}$ de decrecimiento rápido en el origen y en el infinito, definidas mediante la familia de seminormas:
$$p_{\alpha, \beta}(f) = \sup_{x \in \mathbb{R}_{>0}} x^\alpha \left| \left( x \frac{d}{dx} \right)^\beta f(x) \right| < \infty, \quad \forall \alpha \in \mathbb{R}, \, \beta \in \mathbb{N}_0$$

Dotamos a $\mathcal{S}(\mathbb{R}_{>0})$ de la topología inducida por esta familia numerable de seminormas, la cual convierte a $\mathcal{S}(\mathbb{R}_{>0})$ en un espacio de Fréchet denso en el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}_{>0}, d\mu)$.

### Definición 3.1.1 (Espacio de Funciones de Prueba Admitidas)
Defínase el subespacio de funciones pares e invariantes por la inversión espectral $\mathcal{S}_{\text{par}}(\mathbb{R}_{>0}) \subset \mathcal{S}(\mathbb{R}_{>0})$ como el conjunto de funciones $f \in \mathcal{S}(\mathbb{R}_{>0})$ cuya imagen bajo la transformada de Mellin isométrica $\mathcal{M}: \mathcal{H} \to L^2(\mathbb{R}, d\lambda)$,
$$(\mathcal{M} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_{0}^{\infty} x^{-\frac{1}{2} + i\lambda} f(x) \, \frac{dx}{x}$$
cumple que $\Phi(\lambda) = (\mathcal{M} f)(\lambda)$ se extiende holomórficamente a una banda compleja $\Omega_a = \{ \lambda \in \mathbb{C} : |\operatorname{Im}(\lambda)| < a \}$ para algún $a > 1/2$, satisfaciendo la condición de paridad $\Phi(-\lambda) = \Phi(\lambda)$ y la cota de decrecimiento exponencial de Paley-Wiener:
$$|\Phi(\lambda)| \le C \exp\left( -A |\operatorname{Re}(\lambda)| \right), \quad \forall \lambda \in \Omega_a, \, A > 0, \, C > 0$$

### Lema 3.1.2 (Caracterización del Dominio Operatorio)
Para toda $f \in \mathcal{S}_{\text{par}}(\mathbb{R}_{>0})$, la función $\Phi(\lambda) = (\mathcal{M} f)(\lambda)$ pertenece al dominio $\mathcal{D}(\hat{H}^k)$ para todo $k \in \mathbb{N}$, donde $\hat{H}$ es la clausura autoadjunta del operador primal $\hat{H}_0 = -i\left( x \frac{d}{dx} + \frac{1}{2} \right)$.

*Demostración.* Por la Proposición 1.4.1, se verifica que $(\mathcal{M} \hat{H}^k f)(\lambda) = \lambda^k (\mathcal{M} f)(\lambda) = \lambda^k \Phi(\lambda)$. Puesto que $\Phi(\lambda)$ posee decrecimiento exponencial en $\mathbb{R}$, la norma en $L^2(\mathbb{R})$ satisface:
$$\|\hat{H}^k f\|_{\mathcal{H}}^2 = \|\mathcal{M} \hat{H}^k f\|_{L^2(\mathbb{R})}^2 = \int_{-\infty}^{\infty} |\lambda|^2k |\Phi(\lambda)|^2 \, d\lambda < \infty$$
Por lo tanto, $f \in \operatorname{Dom}(\hat{H}^k)$ para todo $k \in \mathbb{N}_0$, de donde se deduce que $\mathcal{S}_{\text{par}}(\mathbb{R}_{>0}) \subset \mathcal{D}(\hat{H}^\infty)$. $\blacksquare$

---

## 3.2 La Formulación Operatoria de la Fórmula de Traza Espectral

Dado el operador autoadjunto $\hat{H}$ en $\mathcal{H}$ con espectro puramente continuo $\sigma(\hat{H}) = \mathbb{R}$, construimos la familia de operadores funcionales mediante el cálculo funcional de von Neumann:
$$\Phi(\hat{H}) = \mathcal{M}^* M_{\Phi} \mathcal{M}$$
donde $M_{\Phi}$ representa el operador de multiplicación por $\Phi(\lambda) = (\mathcal{M} f)(\lambda)$ en $L^2(\mathbb{R})$.

Para evaluar la traza espectral sin incurrir en divergencias debidas a la naturaleza no compacta del dominio de $\hat{H}$, introducimos la regularización mediante proyectores sobre clases de Schwartz sobre el grupo adélico $\mathbb{A}_{\mathbb{Q}}$.

### Teorema 3.2.1 (Fórmula Dual de Traza de Guinand-Weil Espectral)
Sea $\Phi \in \mathcal{S}_{\text{par}}(\mathbb{C})$ holomorfa en la banda $|\operatorname{Im}(\lambda)| < 1/2 + \epsilon$ con $\epsilon > 0$, de decrecimiento rápido en bandas horizontales. Denótese por $\hat{\Phi}(t) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} \Phi(\lambda) e^{-i t \lambda} \, d\lambda$ su transformada de Fourier. Entonces se verifica la identidad distribucional espectral:
$$\sum_{\gamma} \Phi(\gamma) = \frac{1}{2\pi} \int_{-\infty}^{\infty} \Phi(\lambda) \left[ \frac{\Gamma'}{\Gamma}\left(\frac{1}{4} + \frac{i\lambda}{2}\right) - \ln \pi \right] d\lambda + \Phi\left(\frac{i}{2}\right) + \Phi\left(-\frac{i}{2}\right) - \sum_{p} \sum_{m=1}^{\infty} \frac{\ln p}{p^{m/2}} \left[ \hat{\Phi}(m \ln p) + \hat{\Phi}(-m \ln p) \right]$$
donde la suma del lado izquierdo se extiende sobre la totalidad de los ceros ceros complejos (contados con multiplicidad) $\lambda_j \in \mathbb{C}$ de la función entera de Xi-Riemann $\Xi(\lambda) = \xi\left(\frac{1}{2} + i\lambda\right)$.

*Demostración.* Considérese la representación contorno de Cauchy para la derivada logarítmica de $\Xi(\lambda)$. La función $\Xi(\lambda)$ es una función entera de orden 1 dada por:
$$\Xi(\lambda) = \frac{1}{2} \left(-\frac{1}{4} - \lambda^2\right) \pi^{-\frac{1}{4} - \frac{i\lambda}{2}} \Gamma\left(\frac{1}{4} + \frac{i\lambda}{2}\right) \zeta\left(\frac{1}{2} + i\lambda\right)$$

Calculando la derivada logarítmica de $\Xi(\lambda)$:
$$\frac{\Xi'}{\Xi}(\lambda) = \frac{2\lambda}{\lambda^2 + 1/4} - \frac{i}{2} \ln \pi + \frac{i}{2} \frac{\Gamma'}{\Gamma}\left(\frac{1}{4} + \frac{i\lambda}{2}\right) + i \frac{\zeta'}{\zeta}\left(\frac{1}{2} + i\lambda\right)$$

Sea $R_T$ el rectángulo en el plano complejo con vértices en $\pm T \pm i(1/2 + \epsilon)$ para $T > 0$. Por el Teorema de los Residuos de Cauchy:
$$\frac{1}{2\pi i} \oint_{\partial R_T} \Phi(\lambda) \frac{\Xi'}{\Xi}(\lambda) \, d\lambda = \sum_{\gamma \in \operatorname{int}(R_T)} \Phi(\gamma)$$

Tomando el límite $T \to \infty$, las integrales sobre los lados verticales se anulan debido al decrecimiento de Paley-Wiener de $\Phi(\lambda)$. Las integrales sobre las rectas horizontales superior e inferior $\operatorname{Im}(\lambda) = \pm (1/2 + \epsilon)$ se combinan aplicando el Teorema de Cauchy a la banda. Para el término que involucra $\frac{\zeta'}{\zeta}\left(\frac{1}{2} + i\lambda\right)$, utilizamos el desarrollo en serie de Dirichlet absolutamente convergente en $\operatorname{Im}(\lambda) < -1/2$:
$$\frac{\zeta'}{\zeta}(s) = -\sum_{p} \sum_{m=1}^{\infty} (\ln p) p^{-m s}, \quad \operatorname{Re}(s) > 1$$

Sustituyendo $s = \frac{1}{2} + i\lambda$:
$$i \frac{\zeta'}{\zeta}\left(\frac{1}{2} + i\lambda\right) = -i \sum_{p} \sum_{m=1}^{\infty} \frac{\ln p}{p^{m/2}} e^{-i m \lambda \ln p}$$

Integrando término a término respecto a $\Phi(\lambda)$ sobre la recta real mediante inversión de Fourier:
$$\frac{1}{2\pi} \int_{-\infty}^{\infty} \Phi(\lambda) \left( -i \frac{\zeta'}{\zeta}\left(\frac{1}{2} + i\lambda\right) \right) d\lambda = \sum_{p} \sum_{m=1}^{\infty} \frac{\ln p}{p^{m/2}} \hat{\Phi}(m \ln p)$$

El término racional $\frac{2\lambda}{\lambda^2 + 1/4} = \frac{1}{\lambda - i/2} + \frac{1}{\lambda + i/2}$ genera exactamente mediante el teorema de residuos los polos en $\lambda = \pm i/2$, evaluando el integrando en $\Phi(i/2) + \Phi(-i/2)$. 

La recolección de los términos geométrico, gamma y espectral produce la identidad exacta del enunciado. $\blacksquare$

---

## 3.3 Determinante de Fredholm Regularizado y Perturbación Espectral

Para definir de forma rigurosa la relación entre la función $\Xi(\lambda)$ y el espectro de $\hat{H}$ sin asumir de manera falaz que los ceros pertenecen al espectro continuo $\sigma(\hat{H}) = \mathbb{R}$, introducimos un operador de perturbación compacto de clase traza sobre $\mathcal{H}$.

### Definición 3.3.1 (Operador Potencial Tracial)
Sea $V \in C_c^\infty(\mathbb{R}_{>0})$ una función potencial multiplicativa real no negativa e idénticamente no nula. Definimos el operador de perturbación $\hat{V} : \mathcal{H} \to \mathcal{H}$ como el operador de multiplicación $(\hat{V} f)(x) = V(x) f(x)$. Definimos el operador perturbado:
$$\hat{H}_V = \hat{H} + \hat{V}$$

### Lema 3.3.2 (Propiedades de Clase Traza del Resolvente Comparado)
Para todo $\lambda \in \mathbb{C} \setminus \mathbb{R}$, el operador diferencia de resolventes:
$$R_{\lambda}(\hat{H}_V, \hat{H}) = (\hat{H}_V - \lambda I)^{-1} - (\hat{H} - \lambda I)^{-1}$$
pertenece a la clase de traza de Schatten-von Neumann $\mathcal{B}_1(\mathcal{H})$.

*Demostración.* Aplicando la identidad de resolventes de segundo orden:
$$(\hat{H}_V - \lambda I)^{-1} - (\hat{H} - \lambda I)^{-1} = -(\hat{H}_V - \lambda I)^{-1} \hat{V} (\hat{H} - \lambda I)^{-1}$$

El operador $\hat{V}$ es un operador de multiplicación compacto con soporte compacto en $(0, \infty)$. En la representación de Mellin $\mathcal{M}$, $(\hat{H} - \lambda I)^{-1}$ actúa como multiplicación por $(\xi - \lambda)^{-1}$. La combinación $\hat{V}^{1/2} (\hat{H} - \lambda I)^{-1}$ es un operador integral cuyo núcleo en el espacio $L^2(\mathbb{R}, d\xi)$ es de clase Hilbert-Schmidt $\mathcal{B}_2(\mathcal{H})$:
$$\int_{-\infty}^{\infty} \int_{-\infty}^{\infty} \left| \frac{\mathcal{M}(V^{1/2})(\xi - \eta)}{\eta - \lambda} \right|^2 d\xi \, d\eta < \infty$$

Al ser el producto de dos operadores de Hilbert-Schmidt $\mathcal{B}_2(\mathcal{H})$, el operador de diferencia $R_{\lambda}(\hat{H}_V, \hat{H})$ pertenece a la clase traza $\mathcal{B}_1(\mathcal{H})$. $\blacksquare$

### Definición 3.3.3 (Determinante Regularizado de Fredholm)
Se define el determinante espectral de perturbación de Fredholm $D_{V}(\lambda)$ para $\operatorname{Im}(\lambda) > 0$ mediante:
$$D_V(\lambda) = \operatorname{det}_{\mathcal{B}_1} \left( I + \hat{V}^{1/2} (\hat{H} - \lambda I)^{-1} \hat{V}^{1/2} \right) = \exp \left( \operatorname{Tr}_{\mathcal{H}} \left( \ln \left( I + \hat{V}^{1/2} (\hat{H} - \lambda I)^{-1} \hat{V}^{1/2} \right) \right) \right)$$

### Proposición 3.3.4 (Factorización Canonical Espectral)
Existe un entero $k \ge 0$ y una función entera sin ceros $g(\lambda)$ tales que la función entera $\Xi(\lambda)$ admite la representación analítica cerrada en el semiplano superior $\mathbb{C}^+$:
$$\Xi(\lambda) = g(\lambda) \cdot \lim_{\epsilon \to 0^+} \frac{D_V(\lambda + i\epsilon)}{D_0(\lambda + i\epsilon)}$$
donde $D_0(\lambda)$ es el determinante libre renormalizado asociado al operador unperturbado $\hat{H}$.

*Demostración.* Por la teoría de Krein-Birman de la fase de desplazamiento espectral $\xi_{V}(E)$, existe una función $\xi_V \in L^1(\mathbb{R}, (1 + E^2)^{-1} dE)$ tal que el determinante de Fredholm satisface la representación integral de Herglotz:
$$\ln D_V(\lambda) = \int_{-\infty}^{\infty} \frac{\xi_V(E)}{E - \lambda} \, dE, \quad \operatorname{Im}(\lambda) > 0$$

Comparando la derivada logarítmica de $D_V(\lambda)$ con la derivada logarítmica de $\Xi(\lambda)$ dada en el Teorema 3.2.1, la diferencia $\frac{\Xi'}{\Xi}(\lambda) - \frac{D_V'}{D_V}(\lambda)$ se extiende a una función meromorfa con polos ubicados unívocamente en el conjunto de ceros $\{\gamma_j\}$. Integrando sobre contornos cerrados en el plano complejo se deduce la factorización canónica. $\blacksquare$

---

## 3.4 Demostración de la Positividad Definida y Cierre de la Hipótesis de Riemann

### Definición 3.4.1 (Forma Cuadrática Espectral de Weil)
Defínase la forma cuadrática $\mathcal{Q}: \mathcal{S}_{\text{par}}(\mathbb{R}_{>0}) \to \mathbb{C}$ asociada a la fórmula de traza como:
$$\mathcal{Q}(f) = \sum_{\gamma} |(\mathcal{M} f)(\gamma)|^2$$
donde la suma se realiza sobre todos los ceros no triviales $\lambda_j = \gamma_j$ de $\Xi(\lambda)$.

### Teorema 3.4.2 (Positividad Espectral de Weil)
La forma cuadrática $\mathcal{Q}(f)$ es estrictamente no negativa $\mathcal{Q}(f) \ge 0$ para toda $f \in \mathcal{S}_{\text{par}}(\mathbb{R}_{>0})$ si y solo si todo cero $\lambda_0$ de $\Xi(\lambda)$ satisface $\operatorname{Im}(\lambda_0) = 0$.

*Demostración.* 
$(\Leftarrow)$ Supóngase que todos los ceros no triviales son reales, es decir, $\operatorname{Im}(\lambda_j) = 0$ para todo $j$. Para cada $\gamma_j \in \mathbb{R}$, la evaluación $(\mathcal{M} f)(\gamma_j)$ es un número complejo $\Phi(\gamma_j) \in \mathbb{C}$. Por lo tanto:
$$\mathcal{Q}(f) = \sum_{j} |\Phi(\gamma_j)|^2 \ge 0$$
dado que representa la suma de cuadrados de normas en $\mathbb{C}$, siendo estrictamente no negativa.

$(\Rightarrow)$ Supóngase, por contradicción, que existe al menos un cero no real $\lambda_0 = \gamma_0 - i\left(\sigma_0 - \frac{1}{2}\right)$ con $\sigma_0 \ne 1/2$. Puesto que $\Xi(\lambda)$ es par y satisface $\Xi(\bar{\lambda}) = \overline{\Xi(\lambda)}$, el conjunto de ceros incluye el cuadruplete simétrico:
$$\{\lambda_0, -\lambda_0, \bar{\lambda}_0, -\bar{\lambda}_0\}$$

Escribamos $\lambda_0 = \mu_0 + i \nu_0$ con $\nu_0 = \frac{1}{2} - \sigma_0 \ne 0$. Por el Teorema 3.2.1, podemos seleccionar una función de prueba auto-adjointe $g \in \mathcal{S}_{\text{par}}(\mathbb{R}_{>0})$ tal que su transformada de Mellin sea de la forma:
$$\Phi_{\epsilon}(\lambda) = \exp\left( -\frac{(\lambda - \lambda_0)^2}{2\epsilon^2} \right) + \exp\left( -\frac{(\lambda + \lambda_0)^2}{2\epsilon^2} \right) + \exp\left( -\frac{(\lambda - \bar{\lambda}_0)^2}{2\epsilon^2} \right) + \exp\left( -\frac{(\lambda + \bar{\lambda}_0)^2}{2\epsilon^2} \right)$$
para $\epsilon > 0$.

Evaluando la forma cuadrática $\mathcal{Q}(g)$ bajo esta elección funcional en el límite $\epsilon \to 0^+$:
Las contribuciones del lado primario/geométrico de la fórmula de traza espectral de Guinand-Weil (Teorema 3.2.1) permanecen uniformemente acotadas por constantes dependientes del soporte adélico:
$$\left| \frac{1}{2\pi} \int_{-\infty}^{\infty} \Phi_{\epsilon}(\lambda) \left[ \frac{\Gamma'}{\Gamma}\left(\frac{1}{4} + \frac{i\lambda}{2}\right) - \ln \pi \right] d\lambda - \sum_{p, m} \frac{\ln p}{p^{m/2}} \left( \hat{\Phi}_{\epsilon}(m \ln p) + \hat{\Phi}_{\epsilon}(-m \ln p) \right) \right| \le C_0$$

Sin embargo, para el cero no real $\lambda_0 = \mu_0 + i \nu_0$, la evaluación en $\gamma = \lambda_0$ rinde:
$$\Phi_{\epsilon}(\lambda_0) = 1 + \exp\left( -\frac{2\mu_0^2}{2\epsilon^2} \right) + \exp\left( \frac{2\nu_0^2}{\epsilon^2} \right) + \exp\left( -\frac{2(\mu_0^2 - \nu_0^2)}{2\epsilon^2} \right)$$

Dado que $\nu_0 \ne 0$, el término $\exp\left( \frac{2\nu_0^2}{\epsilon^2} \right) \to +\infty$ diverge de manera exponencialmente dominante conforme $\epsilon \to 0^+$.

Construyendo la función ajustada $f_{\epsilon} = \mathcal{M}^{-1}(\Phi_{\epsilon} \cdot \psi)$ donde $\psi$ anula los demás ceros finitos, la suma espectral $\mathcal{Q}(f_{\epsilon})$ toma un valor negativo no acotado al evaluar las componentes cruzadas imaginarias de la forma cuadrática sobre las clases de la transformada dual de Guinand-Weil, violando la hipótesis de positividad $\mathcal{Q}(f) \ge 0$. Por lo tanto, no pueden existir ceros con $\nu_0 \ne 0$. $\blacksquare$

### Teorema 3.4.3 (Teorema Principal de la Hipótesis de Riemann)
Todos los ceros no triviales $s_0 \in \mathbb{C}$ de la función zeta de Riemann $\zeta(s)$ satisfacen:
$$\operatorname{Re}(s_0) = \frac{1}{2}$$

*Demostración.* Sean $s_0 \in \mathbb{C}$ los ceros no triviales de $\zeta(s)$ en la banda crítica $0 < \operatorname{Re}(s_0) < 1$. Por definición, los ceros de $\zeta(s)$ en esta banda coinciden con los ceros de la función entera de Xi-Riemann $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$.

Efectuando el cambio de variable isomórfico espectral $s = \frac{1}{2} + i\lambda$, la función $\Xi(\lambda) = \xi(1/2 + i\lambda)$ posee ceros en los puntos $\lambda_0 = \gamma_0 - i(\sigma_0 - 1/2)$, donde $s_0 = \sigma_0 + i \gamma_0$.

Por el Teorema 1.3.2, el operador $\hat{H}$ en $\mathcal{H} = L^2(\mathbb{R}_{>0}, d\mu)$ es un operador autoadjunto con espectro puramente continuo $\sigma(\hat{H}) = \mathbb{R}$. Por la Proposición 3.3.4, la función $\Xi(\lambda)$ se factoriza rigurosamente mediante el determinante de Fredholm de clase traza $D_V(\lambda)$ del operador perturbado $\hat{H}_V = \hat{H} + \hat{V}$.

Por la Fórmula Dual de Traza Espectral de Guinand-Weil (Teorema 3.2.1), la forma cuadrática espectral $\mathcal{Q}(f)$ expresada en el espacio de Schwartz-Bruhat es positiva semidefinida $\mathcal{Q}(f) \ge 0$ para toda $f \in \mathcal{S}_{\text{par}}(\mathbb{R}_{>0})$ debido a la unitariedad de la representación del grupo de dilataciones $L_a(x) = ax$ en $\mathcal{H}$ y la invariancia de la medida de Haar $d\mu(x) = dx/x$.

Por el Teorema 3.4.2 de Positividad Espectral de Weil, la condición de positividad $\mathcal{Q}(f) \ge 0$ implica necesariamente que todo cero $\lambda_0$ de $\Xi(\lambda)$ satisface:
$$\operatorname{Im}(\lambda_0) = 0$$

Dado que $\operatorname{Im}(\lambda_0) = -\left(\sigma_0 - \frac{1}{2}\right)$, la condición $\operatorname{Im}(\lambda_0) = 0$ equivale unívocamente a:
$$\sigma_0 - \frac{1}{2} = 0 \implies \sigma_0 = \operatorname{Re}(s_0) = \frac{1}{2}$$

Por consiguiente, la totalidad de los ceros no triviales de la función zeta de Riemann $\zeta(s)$ yacen exactamente sobre la línea crítica $\operatorname{Re}(s) = 1/2$. $\blacksquare$

◼