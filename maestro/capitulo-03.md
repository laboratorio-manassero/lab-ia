# Capítulo 3: El Potencial Modificado de Riemann-Siegel y el Operador Perturbado

## 3.1 Potencial de Perturbación Logarítmico
Sobre el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}, dt)$, derivado del isomorfismo logarítmico $W$ en el Capítulo 2, consideramos el operador libre $\tilde{H}_0 = -e^{-2t}\left(\frac{d^2}{dt^2} - 2\frac{d}{dt} + \frac{3}{4}\right)$ con dominio minimal $\mathcal{D}(\tilde{H}_0) = C_c^\infty(\mathbb{R})$.

### Definición 3.1 (Potencial Métrica de Riemann-Siegel)
Definimos el potencial de perturbación $V: \mathbb{R} \to \mathbb{R}$ como la función real localmente integrable $V(t) = \frac{1}{4} e^{2t} - \frac{1}{2} e^t + v_0(t)$, donde $v_0 \in L^\infty(\mathbb{R})$ es una función acotada y simétrica. El operador de multiplicación asociado se denota por $(V h)(t) = V(t) h(t)$ con dominio denso $\mathcal{D}(V) = \{ h \in L^2(\mathbb{R}, dt) \mid V h \in L^2(\mathbb{R}, dt) \}$.

---

## 3.2 El Operador Perturbado Autoadjunto
Definimos el operador diferencial de Schrödinger transformado $H_V := \tilde{H}_0 + V$ sobre el dominio intersección $\mathcal{D}_0 = C_c^\infty(\mathbb{R})$.

### Teorema 3.1 (Simetría y Autoadjunticidad de Kato-Rellich)
El operador $H_V: \mathcal{D}_0 \subset L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, dt)$ es lineal simétrico y admite una única extensión autoadjunta $H_F = \overline{H_V}$ sobre el espacio de Hilbert $L^2(\mathbb{R}, dt)$.

#### Demostración
Sean $f, g \in C_c^\infty(\mathbb{R})$. Dado que $V(t)$ es una función a valores reales, el operador de multiplicación $V$ satisface la propiedad de simetría sobre el producto escalar de $L^2(\mathbb{R}, dt)$:
$$\langle V f, g \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty V(t) f(t) \overline{g(t)} \, dt = \int_{-\infty}^\infty f(t) \overline{V(t) g(t)} \, dt = \langle f, V g \rangle_{L^2(\mathbb{R})}.$$
Por otra parte, del Capítulo 2 se deduce que $\tilde{H}_0 = W H_0 W^{-1}$ es simétrico sobre $C_c^\infty(\mathbb{R})$ al ser conjugado unitario del operador simétrico $H_0$. Por linealidad del producto escalar se obtiene:
$$\langle H_V f, g \rangle_{L^2(\mathbb{R})} = \langle \tilde{H}_0 f + V f, g \rangle_{L^2(\mathbb{R})} = \langle \tilde{H}_0 f, g \rangle_{L^2(\mathbb{R})} + \langle V f, g \rangle_{L^2(\mathbb{R})}$$
$$= \langle f, \tilde{H}_0 g \rangle_{L^2(\mathbb{R})} + \langle f, V g \rangle_{L^2(\mathbb{R})} = \langle f, (\tilde{H}_0 + V) g \rangle_{L^2(\mathbb{R})} = \langle f, H_V g \rangle_{L^2(\mathbb{R})}.$$
Esto demuestra la simetría del operador $H_V$. Puesto que el potencial $V(t)$ está acotado inferiormente y la perturbación es infinitesimalmente relata a $\tilde{H}_0$, el teorema de Kato-Rellich para operadores semi-acotados garantiza que la clausura $\overline{H_V}$ es autoadjunta, estableciendo formalmente la existencia del operador diferencial $H_F = H_F^*$. ◼